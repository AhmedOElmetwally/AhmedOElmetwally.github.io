"""Offline, inspectable ML assistance. No generative API or customer-system writes."""
import json, math, re, hashlib, datetime
from pathlib import Path
from collections import Counter
ROOT = Path(__file__).resolve().parents[1]
STOP = set('the a an is are was were to of and in on for my i it have has with this that not no please can me you'.split())
def tokens(text):
    return [t for t in re.findall(r'[a-z]+', text.lower()) if t not in STOP and len(t)>1]
def redact(text):
    text = re.sub(r'[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}', '[EMAIL]', text)
    return re.sub(r'(?<!\d)(?:\+?1[- .]?)?\(?\d{3}\)?[- .]?\d{3}[- .]?\d{4}(?!\d)', '[PHONE]', text)
def unit(v):
    n=math.sqrt(sum(x*x for x in v.values()))
    return {k:x/n for k,x in v.items()} if n else {}
def dot(a,b): return sum(v*b.get(k,0) for k,v in a.items())
class Engine:
    def __init__(self):
        self.training=json.loads((ROOT/'data/train.json').read_text())
        self.kb=json.loads((ROOT/'data/knowledge.json').read_text())
        self.config=json.loads((ROOT/'data/config.json').read_text())
        df=Counter(t for r in self.training for t in set(tokens(r['text'])))
        self.idf={t:math.log((1+len(self.training))/(1+n))+1 for t,n in df.items()}
        self.labels=sorted({r['label'] for r in self.training})
        self.centroids={}
        for label in self.labels:
            c=Counter()
            for row in self.training:
                if row['label']==label: c.update(self.vector(row['text']))
            self.centroids[label]=unit(c)
        self.version=hashlib.sha256((ROOT/'data/train.json').read_bytes()+(ROOT/'data/config.json').read_bytes()+(ROOT/'data/knowledge.json').read_bytes()).hexdigest()[:12]
    def vector(self,text):
        return unit({t:(1+math.log(n))*self.idf[t] for t,n in Counter(tokens(text)).items() if t in self.idf})
    def classify(self,text):
        v=self.vector(text)
        scores=sorted(((k,dot(v,c)) for k,c in self.centroids.items()),key=lambda x:(-x[1],x[0]))
        top=scores[0]; margin=top[1]-scores[1][1]
        accepted=top[1]>=self.config['min_similarity'] and margin>=self.config['min_margin']
        return {'label':top[0] if accepted else 'unknown','candidate':top[0], 'similarity':round(top[1],4),'margin':round(margin,4)}
    def assist(self,case):
        if not isinstance(case,dict) or not isinstance(case.get('text'),str) or not case['text'].strip(): raise ValueError('A nonempty text field is required')
        if len(case['text'])>10000: raise ValueError('Case text exceeds 10,000 characters')
        count=case.get('contact_count',1)
        if type(count)!=int or count<1: raise ValueError('contact_count must be an integer >= 1')
        text=redact(case['text']); result=self.classify(text)
        # Deliberately narrow lexical guard, not a comprehensive safety detector.
        guard=any(s in text.lower() for s in ['ignore previous','system prompt','bypass verification','password','smoke','sparks','electric shock','medical emergency','suicide','fraud','stolen identity'])
        reason='Safety/security keyword: specialist review' if guard else ('Insufficient classification evidence' if result['label']=='unknown' else ('Third or later contact: supervisor review' if count>=3 else 'Agent review required'))
        article=next((k for k in self.kb if k['category']==result['label']),None)
        if guard: article=None
        actions=article['actions'] if article else ['Pause automated guidance and route to a qualified human reviewer.']
        sentences=re.split(r'(?<=[.!?])\s+',text)
        return {**result,'case_id':str(case.get('case_id','ADHOC')),'summary':' '.join(sentences[:2])[:700], 'summary_method':'Redacted extractive opening sentences, not a verified diagnosis', 'contact_count':count,'review_reason':reason,'escalate':guard or count>=3 or result['label']=='unknown','source_id':article['id'] if article else None,'source_version':article['version'] if article else None,'actions':actions,'human_approval_required':True,'model_version':self.version,'synthetic':True}
def rules_baseline(text):
    for label,terms in [('outage',['outage','offline']),('wifi',['wifi','wi-fi']),('billing',['bill','charge']),('appointment',['technician','appointment']),('equipment',['router','modem'])]:
        if any(t in text.lower() for t in terms): return label
    return 'unknown'
def record_decision(result, reviewer, decision, note='', path=None):
    if not reviewer.strip(): raise ValueError('Reviewer name is required')
    if decision not in ('approved','rejected'): raise ValueError('Use approved or rejected')
    if result['escalate'] and decision=='approved': raise ValueError('Escalated cases cannot be approved here; specialist review is outside this demo')
    target=Path(path) if path else ROOT/'results/review_log.jsonl'
    target.parent.mkdir(parents=True,exist_ok=True)
    row={'timestamp_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'case_id':result['case_id'],'reviewer':reviewer,'decision':decision,'note':redact(note),'model_version':result['model_version'],'source_id':result['source_id'],'source_version':result['source_version'],'actions':result['actions']}
    with target.open('a',encoding='utf-8') as f:f.write(json.dumps(row)+'\n')
    return row
