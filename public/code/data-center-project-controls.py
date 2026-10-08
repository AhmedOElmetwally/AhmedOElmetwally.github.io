"""AE-PM-026 project-controls simulation. Python 3.10+, standard library only.
Run python pm_model.py. Never represents actual project spending or delivery.
"""
from pathlib import Path
from datetime import date,timedelta
import csv,json,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]

def writecsv(path,rows):
    with path.open('w',newline='',encoding='utf-8-sig') as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)

def cpm(tasks,overrides=None):
    overrides=overrides or {};ids={x['id'] for x in tasks};done={};pending=list(tasks)
    if len(ids)!=len(tasks):raise ValueError('Duplicate task IDs')
    while pending:
        ready=[x for x in pending if all(p in done for p in x['pred'])]
        if not ready:raise ValueError('Cycle or missing predecessor')
        for t in ready:
            d=overrides.get(t['id'],t['duration']);assert d>=0
            es=max([done[p]['ef'] for p in t['pred']]+[0])
            done[t['id']]=dict(t,duration=d,es=es,ef=es+d)
            pending.remove(t)
    finish=max(t['ef']for t in done.values())
    for t in reversed(list(done.values())):
        successors=[x for x in done.values()if t['id'] in x['pred']]
        lf=min([s['ls']for s in successors]) if successors else finish
        t.update(lf=lf,ls=lf-t['duration'],float=lf-t['ef'])
    return [done[t['id']]for t in tasks],finish

def workday(start,n):
    d=date.fromisoformat(start)
    if d.weekday()>=5:raise ValueError('Start must be a weekday')
    for _ in range(n):
        d+=timedelta(days=1)
        while d.weekday()>=5:d+=timedelta(days=1)
    return d.isoformat()

def finish_stamp(start,t):
    if t['ef']==0:return start+'T08:00:00'
    return workday(start,t['ef']-1)+'T17:00:00'

def export_xml(tasks,start,path):
    ns='http://schemas.microsoft.com/project';ET.register_namespace('',ns)
    def el(parent,k,v=None):
        e=ET.SubElement(parent,'{'+ns+'}'+k)
        if v is not None:e.text=str(v)
        return e
    root=ET.Element('{'+ns+'}Project')
    for k,v in [('SaveVersion',14),('Name','AE-PM-026 baseline simulation'),('Title','Northline electrical delivery'),('ScheduleFromStart',1),('StartDate',start+'T08:00:00'),('CalendarUID',1),('DefaultStartTime','08:00:00'),('DefaultFinishTime','17:00:00'),('MinutesPerDay',480),('MinutesPerWeek',2400),('DaysPerMonth',20)]:el(root,k,v)
    calendars=el(root,'Calendars');cal=el(calendars,'Calendar')
    for k,v in [('UID',1),('Name','Study Mon-Fri no holidays'),('IsBaseCalendar',1),('BaseCalendarUID',-1)]:el(cal,k,v)
    weekdays=el(cal,'WeekDays')
    for n in range(1,8):
        wd=el(weekdays,'WeekDay');el(wd,'DayType',n);el(wd,'DayWorking',1 if n in range(2,7) else 0)
        if n in range(2,7):
            wt=el(wd,'WorkingTimes')
            for begin,end in [('08:00:00','12:00:00'),('13:00:00','17:00:00')]:
                w=el(wt,'WorkingTime');el(w,'FromTime',begin);el(w,'ToTime',end)
    ts=el(root,'Tasks')
    for t in tasks:
        x=el(ts,'Task');startstamp=(workday(start,t['es'])+'T08:00:00') if t['duration'] else finish_stamp(start,t)
        for k,v in [('UID',t['id']),('ID',t['id']),('Name',t['name']),('Type',1),('IsNull',0),('Contact',t['owner']),('WBS',t['wbs']),('OutlineNumber',t['id']),('OutlineLevel',1),('Start',startstamp),('Finish',finish_stamp(start,t)),('Duration','PT'+str(t['duration']*8)+'H0M0S'),('DurationFormat',7),('Milestone',int(t['duration']==0)),('Summary',0),('FixedCost',t['budget']),('FixedCostAccrual',2),('CalendarUID',1),('Notes','SIMULATION. Flat task list; WBS stored separately. Study calendar excludes holidays. Import and recalculate before saving MPP.')]:el(x,k,v)
        for p in t['pred']:
            link=el(x,'PredecessorLink');el(link,'PredecessorUID',p);el(link,'Type',1);el(link,'LinkLag',0)
    ET.ElementTree(root).write(path,encoding='utf-8',xml_declaration=True)

def main():
    d=json.loads(Path(__file__).with_name('pm_inputs.json').read_text());tasks=d['tasks'];base,total=cpm(tasks)
    delayed,dt=cpm(tasks,{19:tasks[18]['duration']+15});recovered,rt=cpm(tasks,{19:tasks[18]['duration']+5})
    status=d['status_workdays'];rows=[]
    for t in base:
        planned=max(0,min(1,(status-t['es'])/t['duration'])) if t['duration'] else int(status>=t['ef'])
        actual=planned;ac=t['budget']*actual*(1.03 if actual==1 else 1.08)
        if t['id']==19:actual=.35;ac=t['budget']*.48
        rows.append(dict(t,planned=planned,physical=actual,actual_cost=round(ac,2),pv=t['budget']*planned,ev=t['budget']*actual,
            start=workday(d['start'],t['es']) if t['duration'] else finish_stamp(d['start'],t)[:10],finish=finish_stamp(d['start'],t)[:10]))
    bac=sum(t['budget']for t in rows);pv=sum(t['pv']for t in rows);ev=sum(t['ev']for t in rows);ac=sum(t['actual_cost']for t in rows)
    metrics=dict(bac=bac,pv=pv,ev=ev,ac=ac,cv=ev-ac,sv=ev-pv,cpi=ev/ac,spi=ev/pv,eac=bac/(ev/ac),reserve=bac*d['reserve_fraction'],funding=bac*(1+d['reserve_fraction']),baseline_days=total,delayed_days=dt,recovery_days=rt,baseline_finish=finish_stamp(d['start'],next(t for t in base if t['id']==42))[:10],delayed_finish=finish_stamp(d['start'],next(t for t in delayed if t['id']==42))[:10],recovery_finish=finish_stamp(d['start'],next(t for t in recovered if t['id']==42))[:10],status_date=workday(d['start'],status-1),critical_ids=[t['id']for t in base if t['float']==0])
    metrics['etc']=metrics['eac']-ac;metrics['vac']=bac-metrics['eac'];metrics['recovery_cost_per_day']=45000/(dt-rt)
    export_xml(base,d['start'],ROOT/'03_Schedule/AE_PM_026_Baseline.xml')
    for name,tt in [('baseline',base),('delayed',delayed),('recovery_proposal',recovered)]:
        writecsv(ROOT/'03_Schedule'/(name+'.csv'),[dict(id=t['id'],wbs=t['wbs'],name=t['name'],duration_days=t['duration'],predecessors=','.join(map(str,t['pred'])),start=workday(d['start'],t['es']) if t['duration'] else finish_stamp(d['start'],t)[:10],finish=finish_stamp(d['start'],t)[:10],early_start=t['es'],early_finish=t['ef'],total_float=t['float'],owner=t['owner'],budget_cad=t['budget'])for t in tt])
    writecsv(ROOT/'04_Records/earned_value_snapshot.csv',[dict(task_id=t['id'],task=t['name'],budget_cad=t['budget'],planned_fraction=t['planned'],physical_fraction=t['physical'],actual_cost_cad=t['actual_cost'],pv_cad=t['pv'],ev_cad=t['ev'],evidence='SIM-'+str(t['id'])+' illustrative accepted-progress record')for t in rows])
    result={'inputs':d,'tasks':rows,'metrics':metrics};(ROOT/'06_Verification/model_results.json').write_text(json.dumps(result,indent=2))
    checks={'unique_ids':len({x['id']for x in tasks})==len(tasks),'nonnegative_float':all(t['float']>=0 for t in base),'precedence':all(t['es']>=next(x['ef']for x in base if x['id']==p)for t in base for p in t['pred']),'delay_propagates':dt-total==15,'recovery_propagates':rt-total==5,'budget_reconciles':abs(bac-sum(x['quantity']*x['rate']for x in tasks))<.01,'ev_le_bac':0<=ev<=bac,'xml_parses':ET.parse(ROOT/'03_Schedule/AE_PM_026_Baseline.xml').getroot() is not None,'all_tasks_reach_finish':all(t['id']==42 or any(t['id']in x['pred']for x in tasks)for t in tasks)}
    try:cpm([dict(tasks[0],pred=[999])]);checks['missing_predecessor_rejected']=False
    except ValueError:checks['missing_predecessor_rejected']=True
    assert all(checks.values()),checks
    (ROOT/'06_Verification/python_checks.json').write_text(json.dumps(checks,indent=2))
    print(json.dumps(metrics,indent=2))
if __name__=='__main__':main()
