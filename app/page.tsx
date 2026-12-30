"use client";

import Script from "next/script";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
];

type PortfolioSearchItem = {
  title: string;
  category: string;
  summary: string;
  href: string;
  keywords: string[];
};

const portfolioSearchItems: PortfolioSearchItem[] = [

  {
    "title": "Data centre power during maintenance",
    "category": "Case studies",
    "summary": "A trial transformer tap raised the lowest estimated rack voltage from 97.88% to 98.52% with balanced sharing across 100 feeds.",
    "href": "/studies/p01-data-centre-critical-power/index.html",
    "keywords": [
      "Revit 2024",
      "ETAP 19.0.1",
      "1 MW IT load",
      "415 V",
      "Critical power"
    ]
  },
  {
    "title": "Overnight charging for an Ontario depot",
    "category": "Case studies",
    "summary": "The 150 kW grid option met the overnight duty in 12 hours. With only 10 hours, the modelled fleet fell 162.5 kWh short even before charging taper.",
    "href": "/studies/p03-ev-depot-charging/index.html",
    "keywords": [
      "AutoCAD",
      "ETAP",
      "Python",
      "Power BI",
      "Excel",
      "EV infrastructure"
    ]
  },
  {
    "title": "Office electrical design and coordination",
    "category": "Case studies",
    "summary": "I checked 85 populated branch circuits across four office levels. Upsizing 13 branches brought the highest estimated voltage drop to 4.931%, including the design allowance.",
    "href": "/studies/p00-office-electrical-design/index.html",
    "keywords": [
      "AutoCAD",
      "Excel",
      "Four levels",
      "2,880 m²",
      "Building services"
    ]
  },

  {
    "title": "Electricity cost and flexible-load recovery",
    "category": "Case studies",
    "summary": "Moving flexible work earlier cut the simulated June bill by 16.21%. The process still finished on time in all 9,840 single-interruption tests.",
    "href": "/studies/p04-flexible-electricity-demand/index.html",
    "keywords": [
      "Python",
      "Excel",
      "Ontario tariff study",
      "Synthetic June 2026",
      "Energy analytics"
    ]
  },
  {
    "title": "Battery degradation and capacity forecasts",
    "category": "Case studies",
    "summary": "I compared four forecasts using 636 NASA discharge records. The latest measurement led at one step, while a recent trend performed better at several longer horizons.",
    "href": "/studies/p5a-battery-capacity-forecasts/index.html",
    "keywords": [
      "NASA Ames data",
      "Python",
      "MATLAB",
      "Excel",
      "Power BI",
      "Battery analytics"
    ]
  },
  {
    "title": "5 V, 2 A buck converter and thermal margins",
    "category": "Case studies",
    "summary": "I routed a two-layer 5 V board and modelled 115,968 operating points. Worst-case full-load efficiency fell below the 80% goal. Bench testing remains open.",
    "href": "/studies/p5b-dc-buck-converter/index.html",
    "keywords": [
      "KiCad",
      "ngspice",
      "MATLAB and Simulink",
      "LM2596",
      "Power electronics"
    ]
  },

  {
    "title": "The cost of earlier UPS delivery",
    "category": "Case studies",
    "summary": "With a fixed CAD 175,000 premium, moving demand from July 5 to July 19 changed mean incremental NPV from a CAD 10,937 gain to a CAD 3,735 loss across 3,000 paired trials.",
    "href": "/studies/p07-ups-delivery-economics/index.html",
    "keywords": [
      "Python",
      "Excel",
      "Power BI",
      "Simulated 1 MW data centre investment",
      "Investment advisory"
    ]
  }
,
  {
    title: "Data-Centre Electrical Project Delivery & Controls",
    category: "Project Delivery & Controls",
    summary: "A 1 MW data-centre electrical delivery simulation covering scope, schedule, cost, procurement, risk, change control and recovery planning.",
    href: "#project-data-center-delivery",
    keywords: ["data centre", "project management", "project controls", "schedule", "earned value", "procurement", "risk", "recovery planning", "switchgear", "ProjectLibre", "factory production", "delay"],
  },
  {
    title: "AI-Assisted Telecom Service Recovery",
    category: "AI, Data & Technical Operations",
    summary: "A synthetic-data prototype combining Python, Salesforce, Power BI, SQL, Jira and Miro with controlled human review.",
    href: "#project-ai-telecom-recovery",
    keywords: ["ai", "telecom", "service recovery", "salesforce", "power bi", "python", "sql", "jira", "miro", "human review", "topic accuracy", "referrals", "offline assistant", "critical cases"],
  },
  {
    title: "Electrical Design & BIM",
    category: "Engineering Projects",
    summary: "Revit MEP, AutoCAD Electrical, lighting, power, MCC and coordinated drawing work.",
    href: "#project-group-design",
    keywords: ["electrical design", "bim", "revit mep", "autocad", "autocad electrical", "mcc", "lighting", "panel layout"],
  },
  {
    title: "Power Systems & Protection",
    category: "Engineering Projects",
    summary: "Load flow, short circuit, voltage stability, N-1 contingency and protection studies.",
    href: "#project-group-power",
    keywords: ["power systems", "protection", "load flow", "short circuit", "voltage stability", "n-1", "etap", "psat"],
  },
  {
    title: "ETAP Relay Coordination",
    category: "Power-System Protection",
    summary: "Six-position overcurrent coordination with approximately 0.4 s grading intervals.",
    href: "#project-02",
    keywords: ["etap", "relay coordination", "overcurrent", "fault analysis", "protection"],
  },
  {
    title: "Revit MEP Electrical Parking Design",
    category: "Electrical Design & BIM",
    summary: "A 12-sheet coordinated package covering seven electrical and low-voltage systems.",
    href: "#project-03",
    keywords: ["revit mep", "electrical design", "bim", "fire alarm", "security", "conduit", "cable tray"],
  },
  {
    title: "AutoCAD Electrical MCC & Panel Layout",
    category: "Electrical Design",
    summary: "Motor-control schematics, component tagging, wire numbering and panel-layout documentation.",
    href: "#project-05",
    keywords: ["autocad electrical", "mcc", "motor control", "panel layout", "schematic", "electrical drawings"],
  },
  {
    title: "Batteries, EVs & Power Conversion",
    category: "Engineering Projects",
    summary: "Battery swapping, battery studies, EV charging, PMSM control and isolated converters.",
    href: "#project-group-battery",
    keywords: ["ev batteries", "battery", "energy storage", "ev charging", "power conversion", "pmsm", "bms"],
  },
  {
    title: "60 V Battery Swapping Station",
    category: "Battery Systems",
    summary: "Physical prototype with protected charging, monitoring, secure bays and thermal cut-off.",
    href: "#project-06",
    keywords: ["battery swapping", "lithium-ion", "charging protection", "thermal monitoring", "prototype validation", "battery safety"],
  },
  {
    title: "EV Charging & Power Conversion",
    category: "Graduate Engineering Projects",
    summary: "Constant-current and constant-voltage charging, on-board charging, active power decoupling and isolated converter studies.",
    href: "#project-09",
    keywords: ["ev charging", "cc-cv", "onboard charger", "obc", "active power decoupling", "dab", "sab"],
  },
  {
    title: "Generation Economics & Dispatch",
    category: "Power-System Economics",
    summary: "Constrained dispatch, incremental cost, tariffs, transmission losses and penalty factors.",
    href: "#project-13",
    keywords: ["economic dispatch", "generation economics", "incremental cost", "tariffs", "transmission losses", "penalty factors"],
  },
  {
    title: "Distribution, Lighting & Utilization",
    category: "Electrical Utilization",
    summary: "Lighting, feeders, distribution boards, electric traction and industrial heating calculations.",
    href: "#project-14",
    keywords: ["lighting", "distribution", "feeders", "distribution boards", "electric traction", "industrial heating"],
  },
  {
    title: "Renewable Energy & Sustainability",
    category: "Engineering Projects",
    summary: "Solar PV, wind-turbine design, energy analysis and sustainable-building studies.",
    href: "#project-group-renewable",
    keywords: ["renewable energy", "solar pv", "wind energy", "qblade", "pv", "sustainability", "energy analysis"],
  },
  {
    title: "Professional Experience",
    category: "Industry Experience",
    summary: "Energy analysis, project coordination, supplier management, procurement and technical operations.",
    href: "#experience",
    keywords: ["project coordination", "supplier management", "supplier quality", "procurement", "vendor management", "technical operations", "energy analysis"],
  },
  {
    title: "Engineering Expertise",
    category: "Skills & Tools",
    summary: "Electrical, analytical, project and technical operations skills demonstrated through professional work, projects and training.",
    href: "#expertise",
    keywords: ["matlab", "simulink", "excel", "power bi", "power query", "project management", "technical skills"],
  },
  {
    title: "Certifications & Training",
    category: "Professional Development",
    summary: "Golden Key lifetime membership, Honour Roll recognition, electrical design, power distribution, renewable energy, AI, procurement and OSPE membership credentials.",
    href: "#certifications",
    keywords: ["certifications", "training", "honour roll", "academic recognition", "ospe", "professional membership", "generative ai", "procurement", "schneider electric"],
  },
];

const popularSearchKeywords = [
  "Electrical Design",
  "Power Systems",
  "EV Batteries",
  "Project Coordination",
  "Supplier Management",
  "Procurement",
];

type FeaturedMetric = {
  value: string;
  label: string;
  note?: string;
};

type FeaturedMedia = {
  src: string;
  alt: string;
  caption: string;
};

type FeaturedItem = {
  category: string;
  title: string;
  description: string;
  highlights: string[];
  tools: string[];
  metrics?: FeaturedMetric[];
  media?: FeaturedMedia[];
  links?: { label: string; href: string }[];
};

const portfolioExamples: FeaturedItem[] = [
  {
    category: "Project Delivery & Controls | Independent Portfolio Simulation",
    title: "Data-Centre Electrical Project Delivery & Controls",
    description:
      "A simulated switchgear delay put a data centre handover 15 working days behind schedule. I tested a CAD 45,000 plan that could recover ten days. It still left a five-day gap and depended on a faster factory schedule.",
    highlights: ["Electrical delivery plan", "Schedule and cost control", "Delay recovery analysis"],
    tools: ["Excel", "ProjectLibre", "Python", "CPM scheduling"],
    metrics: [
      { value: "43", label: "Logic-linked activities", note: "Structured from electrical design and procurement through installation, commissioning and closeout." },
      { value: "218 days", label: "Baseline working duration", note: "Verified after importing the schedule into ProjectLibre." },
      { value: "CAD 5.505M", label: "Distributed cost baseline", note: "Fictional planning value supported by a CAD 550,500 management reserve." },
      { value: "10 days", label: "Delay recovery proposed", note: "The proposal depended on the supplier increasing its production rate by 65.1%." },
    ],
    links: [
      { label: "View Project Brief", href: "/reports/data-center-delivery-project-brief.pdf" },
      { label: "View Detailed Case Study", href: "#project-data-center-delivery" },
    ],
  },
  {
    category: "AI, Data & Technical Operations | Independent Portfolio Prototype",
    title: "AI-Assisted Telecom Service Recovery",
    description:
      "Built and tested a synthetic-data prototype that classifies telecom service cases, retrieves approved guidance, identifies cases requiring escalation and records a human review decision. The workflow combines a Python assistance engine with Salesforce, Power BI, SQL, Jira and Miro.",
    highlights: ["Human review controls", "Salesforce workflow", "Operational analytics"],
    tools: ["Python", "Salesforce", "Power BI", "SQL", "Jira", "Miro"],
    metrics: [
      { value: "25 / 30", label: "Original held-out cases classified correctly", note: "The original TF-IDF prototype achieved 83.3% accuracy and 0.842 macro F1. The revised regression run scored 28/30. The separate 204-case benchmark remained at 86.76%." },
      { value: "600", label: "Synthetic cases analysed", note: "Power BI and SQL checks confirmed 600 unique cases and a 43.17% repeat-case rate." },
      { value: "25", label: "Automated tests passed", note: "Tests covered the local assistance engine, review metadata and financial-model data checks." },
      { value: "6", label: "Salesforce cases tested", note: "Approval, rejection, referral, changed-case protection and approval invalidation were exercised in a trial environment." },
    ],
    links: [
      { label: "View Project Record", href: "/reports/ai-telecom-recovery-project-record.pdf" },
      { label: "View Detailed Case Study", href: "#project-ai-telecom-recovery" },
    ],
  },
  {
    category: "Professional Energy Analysis",
    title: "Ontario Electricity Market & Facility Cost Analysis",
    description:
      "I used data from Ontario’s Independent Electricity System Operator and Hydro One to build a three-year price forecast and a facility billing model. For senior leaders, I compared solar suppliers, reviewed incentives and assessed physical and virtual power purchase agreements.",
    highlights: ["Ontario market", "Facility billing", "Renewable procurement"],
    tools: ["IESO", "Hydro One", "Forecasting", "Billing models"],
    metrics: [
      { value: "3 years", label: "Ontario electricity-price forecast", note: "Built in Excel and Power Query to support facility cost planning." },
      { value: "9.89", label: "Mean absolute error in CAD/MWh", note: "Measured the forecast against historical hourly market prices." },
      { value: "CAD 50M+", label: "Potential incentives identified", note: "Reviewed energy and industrial funding opportunities for PowerCo Canada." },
      { value: "14", label: "Solar suppliers assessed", note: "Compared 14 solar suppliers and reviewed 11 PPA/VPPA cases for renewable-energy procurement analysis." },
    ],
  },
  {
    category: "Supplier Quality & Technical Operations",
    title: "Telecom Supplier and Process Improvement",
    description:
      "At Telecom Egypt, I worked with suppliers and 53 technical teams to get equipment back into service. We refurbished 81,000 devices and recycled another 22,000.",
    highlights: ["Supplier quality", "Corrective actions", "Process improvement"],
    tools: ["Technical review", "SOPs", "RACI", "Action tracking"],
    metrics: [
      { value: "84%", label: "Supplier issues resolved", note: "Closed 84% of 433 cases through technical reviews and corrective-action follow-up." },
      { value: "Up to 66%", label: "Reduction in downtime from unassigned tasks across 53 teams", note: "Clarified unclaimed tasks using SOPs, RACI matrices, Gantt planning and clear ownership." },
      { value: "103,000", label: "Telecom devices recovered", note: "Recycled 22,000 ADSL units and refurbished 81,000 VDSL units for reuse." },
      { value: "≈US$120K", label: "Savings from the recovery program", note: "Achieved through supplier negotiations and a revised business plan." },
    ],
  },
  {
    category: "Electrical Design & BIM",
    title: "Revit MEP Electrical Parking Design",
    description:
      "Developed and coordinated a 12-sheet electrical drawing set covering lighting, emergency lighting, fire alarm, security, receptacles, cable trays and conduit routing, including interference resolution and family modification.",
    highlights: ["12 drawing sheets", "7 electrical systems", "3D coordination"],
    tools: ["Revit MEP", "Electrical families", "Clash resolution", "Drawing production"],
    media: [
      {
        src: "/assets/featured/revit-3d.png",
        alt: "Revit MEP three-dimensional electrical conduit coordination sheet",
        caption: "Three-dimensional Revit view showing how conduit routes for multiple electrical systems were coordinated through the parking level to avoid overlaps with other modelled services.",
      },
      {
        src: "/assets/featured/revit-total-plan.png",
        alt: "Revit MEP coordinated total electrical conduit plan",
        caption: "Combined conduit plan used to review all electrical routes together, identify conflicts and coordinate the installation before construction.",
      },
      {
        src: "/assets/featured/revit-legend.png",
        alt: "Revit MEP electrical legends and drawing-sheet index",
        caption: "Drawing index and electrical legends that organize the 12-sheet package and define the symbols used across the coordinated plans.",
      },
    ],
    links: [
      { label: "View Drawing Set", href: "/reports/revit-electrical-drawing-set.pdf" },
      { label: "View Certificate", href: "/certificates/revit-mep-electrical-certificate.pdf" },
    ],
  },
  {
    category: "Power Systems",
    title: "Modified IEEE 14-Bus Power-System Analysis",
    description:
      "Led a two-person graduate project covering normal power flow, fault calculations, voltage stability and transfer limits on a modified IEEE 14-bus network. The study also tested whether the system could continue operating after one transmission line was disconnected.",
    highlights: ["57.25 MW secure transfer limit after a line outage", "39.873 kA three-phase fault", "45% load increase tested"],
    tools: ["PSAT", "MATLAB", "Simulink", "Continuation power flow"],
    media: [
      {
        src: "/assets/featured/power-system-pv.png",
        alt: "PV curves at Bus 11 comparing the base case and a Line 2-4 outage",
        caption: "Power-voltage curves at Bus 11 show how much additional load the system could support before voltage instability. After Line 2-4 was disconnected, the curve reached its limit earlier, indicating a smaller stability margin.",
      },
    ],
    links: [{ label: "View Project Report", href: "/reports/ieee-14-bus-project-report.pdf" }],
  },
  {
    category: "EV Batteries & Charging Systems",
    title: "60 V Battery Swapping Station for Electric Scooters",
    description:
      "Led a four-person team to design and build a station where electric-scooter users could exchange a discharged battery for a fully charged one. Three charging chambers used circuit breakers, relays, voltage and temperature monitoring, and mechanical and electrical interlocks to protect the batteries and control access.",
    highlights: ["Physical prototype", "45°C charging cut-off"],
    tools: ["ETAP", "AutoCAD", "Lithium-ion Battery System", "Charging Protection", "Voltage & Temperature Monitoring", "Prototype Validation"],
    media: [
      {
        src: "/assets/featured/battery-prototype.jpg",
        alt: "Completed battery swapping station prototype beside an electric scooter",
        caption: "Working three-chamber station built to hold and charge replacement scooter batteries, control access through electrical and mechanical interlocks, and support safe battery exchanges during testing.",
      },
      {
        src: "/assets/featured/battery-schematic.png",
        alt: "Battery swapping station control and charging schematic",
        caption: "Electrical control diagram showing how each charger, voltage and temperature sensor, protection relay and chamber lock worked together to charge batteries safely and prevent unauthorized access.",
      },
    ],
    links: [{ label: "View Schematic", href: "/reports/battery-system-schematic.pdf" }],
  },
];
const featuredItems: FeaturedItem[] = [
  portfolioExamples[2], portfolioExamples[3], portfolioExamples[6],
  portfolioExamples[0],
  {
    title: "Office electrical design", category: "Building services · Design study",
    description: "I checked 85 branch circuits across four floors. Increasing conductor sizes on 13 circuits brought the highest estimated voltage drop to 4.931%, just below the 5% design limit.",
    highlights: ["85 circuits","Four floors"], tools: ["AutoCAD","Excel"],
    media: [{src:"/assets/diagrams/office.webp",alt:"Office electrical design drawing",caption:"Office electrical layout · Four-level design study"}],
    links: [{label:"Read the study",href:"/studies/p00-office-electrical-design/index.html"}]
  },
  portfolioExamples[5],
  {
    title:"Overnight EV depot charging", category:"Transport electrification · Design study",
    description:"Could 12 vehicles finish charging by 6 a.m.? A 150 kW supply met the target with 12 hours available. A two-hour delay left a 162.5 kWh shortfall, even before allowing for slower charging near full capacity.",
    highlights:["12 vehicles","1,350 kWh required"],tools:["ETAP","Python","AutoCAD"],
    media:[{src:"/assets/diagrams/depot.webp",alt:"EV charging depot layout",caption:"Ontario depot · Overnight fleet charging study"}],
    links:[{label:"Read the study",href:"/studies/p03-ev-depot-charging/index.html"}]
  },
];


const impactStats = [
  { value: "93.13%", label: "Master of Engineering average", note: "University of Windsor, Honour Roll recognition" },
  { value: "CAD 50M+", label: "In potential incentives reviewed at PowerCo", note: "Canadian energy and industrial funding programs assessed for procurement planning" },
  { value: "103,000", label: "Devices recovered at Telecom Egypt", note: "22,000 ADSL units recycled and 81,000 VDSL units refurbished for reuse" },
  { value: "Up to 66%", label: "Reduction in downtime from unassigned tasks", note: "Improved task ownership across 53 teams using SOPs, RACI matrices and Gantt planning" },
];

const expertiseGroups = [
  {
    number: "01",
    example: "IEEE 14-bus study", href: "#project-01",
    title: "Power Systems & Analysis",
    description: "I modelled power flows, calculated fault currents and compared protection settings. On a modified IEEE 14-bus network, I assessed how a line outage changed transfer capacity.",
    skills: ["ETAP", "PSAT", "MATLAB", "Simulink", "Power Flow", "Short-Circuit Analysis", "Voltage Stability", "N-1 Contingency", "Protection"],
    className: "expertise-power",
  },
  {
    number: "02",
    example: "Revit parking design", href: "#project-03",
    title: "Electrical Design",
    description: "I coordinated building services in Revit MEP and prepared lighting plans, motor control schematics and panel layouts in AutoCAD and AutoCAD Electrical.",
    skills: ["AutoCAD", "AutoCAD Electrical", "Revit MEP", "DIALux", "Electrical Layouts", "Wiring Diagrams", "Panel Drawings"],
    className: "expertise-design",
  },
  {
    number: "03",
    example: "PowerCo Canada co-op", href: "#role-powerco",
    title: "Energy, Markets & Renewables",
    description: "At PowerCo Canada, I used Ontario market and utility data to forecast electricity costs, check invoices and compare options for rooftop solar.",
    skills: ["Ontario Electricity Market", "IESO", "Hydro One", "Energy Forecasting", "Facility Billing", "Solar PV", "PPA/VPPA", "PVsyst", "QBlade"],
    className: "expertise-energy",
  },
  {
    number: "04",
    example: "Telecom Egypt equipment recovery", href: "#role-telecom",
    title: "Project coordination and supplier quality",
    description: "At Telecom Egypt, I coordinated supplier inspections, tracked corrective actions and managed acceptance records from purchase order to final sign-off.",
    skills: ["Project Coordination", "Supplier Management", "Procurement Support", "Technical Vendor Management", "Tender Requirements", "SOP Development", "RACI", "Corrective Actions", "Supplier Performance"],
    className: "expertise-operations",
  },
  {
    number: "05",
    example: "Battery forecasting study", href: "/studies/p5a-battery-capacity-forecasts/index.html",
    title: "Data analysis and engineering software",
    description: "I use Excel and Power Query for cost models, Python for scenario analysis, and Power BI to compare results. My engineering projects also include circuit simulation and PCB layout.",
    skills: ["Excel", "Power Query", "Power BI", "think-cell", "Microsoft Project", "SharePoint", "Proteus", "Python", "SQL", "KiCad", "ProjectLibre"],
    className: "expertise-tools",
  },
];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  colour: string;
};

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1000, y: -1000 };
    const colours = [
      "rgba(247, 249, 251, 0.74)",
      "rgba(219, 199, 176, 0.72)",
      "rgba(104, 139, 171, 0.66)",
    ];

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let running = true;

    const makeParticles = () => {
      const count = width < 720 ? 24 : Math.min(64, Math.floor(width / 22));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: reducedMotion ? 0 : (Math.random() - 0.5) * 0.16,
        vy: reducedMotion ? 0 : (Math.random() - 0.5) * 0.16,
        radius: index % 7 === 0 ? 1.65 : 1.1,
        colour: colours[index % colours.length],
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const neighbour = particles[j];
          const dx = particle.x - neighbour.x;
          const dy = particle.y - neighbour.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 126) {
            const opacity = (1 - distance / 126) * 0.13;
            context.beginPath();
            context.strokeStyle = `rgba(219, 227, 232, ${opacity})`;
            context.lineWidth = 0.7;
            context.moveTo(particle.x, particle.y);
            context.lineTo(neighbour.x, neighbour.y);
            context.stroke();
          }
        }
        context.beginPath();
        context.fillStyle = particle.colour;
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      makeParticles();
      draw();
    };

    const animate = () => {
      if (!running || reducedMotion) return;
      particles.forEach((particle) => {
        const dx = pointer.x - particle.x;
        const dy = pointer.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 170 && distance > 1) {
          particle.vx -= (dx / distance) * 0.00055;
          particle.vy -= (dy / distance) * 0.00055;
        }
        particle.vx *= 0.998;
        particle.vy *= 0.998;
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < -8) particle.x = width + 8;
        if (particle.x > width + 8) particle.x = -8;
        if (particle.y < -8) particle.y = height + 8;
        if (particle.y > height + 8) particle.y = -8;
      });
      draw();
      frame = window.requestAnimationFrame(animate);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reducedMotion) {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(animate);
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    if (!reducedMotion) frame = window.requestAnimationFrame(animate);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}

function FeaturedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const touchStart = useRef<number | null>(null);
  const current = featuredItems[activeIndex];

  const selectItem = (index: number, fromUser = true) => {
    const normalized = (index + featuredItems.length) % featuredItems.length;
    setActiveIndex(normalized);
    setActiveMediaIndex(0);
    if (fromUser) setUserInteracted(true);
  };

  const selectMedia = (index: number) => {
    if (!current.media?.length) return;
    const normalized = (index + current.media.length) % current.media.length;
    setActiveMediaIndex(normalized);
    setUserInteracted(true);
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || paused || userInteracted) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((index) => (index + 1) % featuredItems.length);
        setActiveMediaIndex(0);
      }
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, userInteracted]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectItem(activeIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectItem(activeIndex + 1);
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") touchStart.current = event.clientX;
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== "touch" || touchStart.current === null) return;
    const distance = event.clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(distance) < 48) return;
    selectItem(activeIndex + (distance < 0 ? 1 : -1));
  };

  return (
    <section
      id="featured"
      className="featured-section"
      aria-labelledby="featured-title"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="featured-shell">
        <header className="featured-heading">
          <div>
            <p className="section-label">Portfolio highlights</p>
            <h2 id="featured-title">Selected engineering work</h2>
          </div>
          <p className="section-intro">
            Two workplace projects, a working prototype and four design and analysis studies.
          </p>
        </header>

        <div className="featured-stage-shell">
          <div className="featured-stage" aria-live="polite">
            <div className="featured-visual">
            <div className="featured-index" aria-hidden="true">{String(activeIndex + 1).padStart(2, "0")}</div>
            {current.metrics ? (
              <div className="metric-flash-grid">
                {current.metrics.map((metric, index) => (
                  <article className="metric-flash-card" key={`${metric.value}-${index}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{metric.value}</strong>
                    <p>{metric.label}</p>
                    {metric.note && <small>{metric.note}</small>}
                  </article>
                ))}
              </div>
            ) : current.media ? (
              <div className="featured-media-shell">
                <div className="featured-media-visual">
                  <div className="featured-media-frame">
                    {current.media.map((media, index) => (
                      <img
                        key={media.src}
                        className={index === activeMediaIndex ? "is-active" : ""}
                        src={media.src}
                        alt={media.alt}
                        loading={activeIndex === 2 && index === 0 ? "eager" : "lazy"}
                      />
                    ))}
                  </div>
                  {current.media.length > 1 && (
                    <div className="media-overlay-nav" aria-label="Project image navigation">
                      <button
                        type="button"
                        aria-label="Previous image in this project"
                        onClick={() => selectMedia(activeMediaIndex - 1)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
                      </button>
                      <button
                        type="button"
                        aria-label="Next image in this project"
                        onClick={() => selectMedia(activeMediaIndex + 1)}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
                      </button>
                    </div>
                  )}
                </div>
                <div className="media-caption-row">
                  <p>{current.media[activeMediaIndex].caption}</p>
                  {current.media.length > 1 && (
                    <div className="media-thumbs" aria-label="Choose project image">
                      {current.media.map((media, index) => (
                        <button
                          key={media.src}
                          className={index === activeMediaIndex ? "is-active" : ""}
                          type="button"
                          aria-label={`Show image ${index + 1}: ${media.caption}`}
                          aria-pressed={index === activeMediaIndex}
                          onClick={() => selectMedia(index)}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : null}
            </div>

            <article className="featured-copy" key={current.title}>
              <p className="featured-category">{current.category}</p>
              <h3>{current.title}</h3>
              <p className="featured-description">{current.description}</p>
              <div className="highlight-chips" aria-label="Key highlights">
                {current.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
              </div>
              <div className="tool-list" aria-label="Tools and technical areas">
                {current.tools.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
              {current.links && (
                <div className="featured-links">
                  {current.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target={link.href.startsWith("#") ? undefined : "_blank"}
                      rel={link.href.startsWith("#") ? undefined : "noreferrer"}
                    >
                      {link.label}
                      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8" /></svg>
                    </a>
                  ))}
                </div>
              )}
            </article>
          </div>

          <div className="featured-stage-controls" aria-label="Featured project navigation">
            <button
              className="project-edge-button is-previous"
              type="button"
              aria-label="Previous featured project"
              onClick={() => selectItem(activeIndex - 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button
              className="project-edge-button is-next"
              type="button"
              aria-label="Next featured project"
              onClick={() => selectItem(activeIndex + 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>

        <div className="featured-controls">
          <div className="featured-arrows">
            <button type="button" aria-label="Previous featured project" onClick={() => selectItem(activeIndex - 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" aria-label="Next featured project" onClick={() => selectItem(activeIndex + 1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
          <div className="featured-dots" aria-label="Select featured project">
            {featuredItems.map((item, index) => (
              <button
                key={item.title}
                className={index === activeIndex ? "is-active" : ""}
                type="button"
                aria-label={`Show ${item.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => selectItem(index)}
              />
            ))}
          </div>
          <p className="featured-counter">
            <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
            <span>/</span>
            {String(featuredItems.length).padStart(2, "0")}
          </p>
        </div>
      </div>
    </section>
  );
}

function AboutExpertise() {
  return (
    <>
      <section id="about" className="about-section" aria-labelledby="about-title">
        <div className="about-shell">
          <div className="about-heading">
            <div>
              <p className="section-label section-label-light">About</p>
              <h2 id="about-title">Electrical design and<br />energy analysis</h2>
            </div>
            <div className="about-copy">
              <p className="about-lead">
                I’m a Field/Office Coordinator in Kiewit’s Ganotec District. I earned my MEng in Electrical and Computer Engineering at the University of Windsor.
              </p>
              <p>
                My interest in renewable energy took me from installing rooftop solar panels to comparing power purchase agreements. I like working through the practical questions behind a design. How much power is available? What happens if equipment arrives late? Which costs change if we move a load to a different hour?</p>
            </div>
          </div>

          <div className="about-focus" aria-label="Professional focus">
            <p>Professional focus</p>
            <div><span>01</span><strong>Electrical engineering</strong></div>
            <div><span>02</span><strong>Renewable energy engineering</strong></div>
            <div><span>03</span><strong>Electrical and computer engineering</strong></div>
          </div>

          <div className="impact-grid" aria-label="Selected impact statistics">
            {impactStats.map((stat, index) => (
              <article className="impact-card" key={stat.label}>
                <span className="impact-number">{String(index + 1).padStart(2, "0")}</span>
                <strong>{stat.value}</strong>
                <h3>{stat.label}</h3>
                <p>{stat.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="expertise" className="expertise-section" aria-labelledby="expertise-title">
        <div className="expertise-shell">
          <header className="expertise-heading">
            <div>
              <p className="section-label">Engineering Expertise</p>
              <h2 id="expertise-title">Technical skills and tools</h2>
            </div>
            <p>
              Each skill area links to a project, work assignment or technical study that shows how I applied it.
            </p>
          </header>

          <div className="expertise-grid">
            {expertiseGroups.map((group) => (
              <article className={`expertise-card ${group.className}`} key={group.title}>
                <div className="expertise-card-top">
                  <span>{group.number}</span>
                  <span className="expertise-line" aria-hidden="true" />
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="expertise-skills" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
                <a className="skill-example" href={group.href}>{group.example} <span aria-hidden="true">→</span></a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProfessionalExperience() {
  const powercoMedia: FeaturedMedia[] = [
    { src: "/assets/experience/powerco/powerco-campus.webp", alt: "Ahmed Elmetwally outside PowerCo Canada", caption: "At PowerCo Canada during the four-month engineering co-op supporting energy-market analysis and procurement research." },
    { src: "/assets/experience/powerco/powerco-meeting-edited.webp", alt: "Ahmed Elmetwally presenting battery-materials and energy-market findings to the PowerCo procurement team", caption: "Presenting battery-materials and energy-market findings to the procurement team and senior leadership, including current market updates and industry trends." },
    { src: "/assets/experience/powerco/powerco-presentation.webp", alt: "Ahmed Elmetwally speaking at a Western University energy event", caption: "Presented at a Western University energy event to 100+ students and industry representatives from major Ontario companies, discussing energy markets, batteries and battery materials, Canadian government incentives, and sustainability." },
  ];
  const mediaBuyerMedia: FeaturedMedia[] = [
    { src: "/assets/experience/media-buying/141843.webp", alt: "Campaign dashboard showing multi-client advertising performance", caption: "Multi-client campaign dashboard used to compare advertising spend, audience reach, impressions and cost per result before reallocating budgets." },
    { src: "/assets/experience/media-buying/141619.webp", alt: "E-commerce campaign dashboard showing purchase results", caption: "E-commerce results reviewed by advertising spend, completed purchases and cost per purchase." },
    { src: "/assets/experience/media-buying/142311.webp", alt: "Shopify theme editor for an e-commerce storefront", caption: "Storefront theme editor used to configure campaign landing pages and keep the customer journey consistent with the advertisements." },
  ];
  const khaldaMedia: FeaturedMedia[] = [
    { src: "/assets/experience/khalda/field-training.webp", alt: "Ahmed Elmetwally at a Khalda Petroleum field site", caption: "Electrical maintenance training in an operating oil and gas field environment." },
  ];
  const solarMedia: FeaturedMedia[] = [
    { src: "/assets/experience/smart-solar/inverter-cabling.webp", alt: "Solar inverter and three-phase cabling", caption: "Inverter and three-phase cable connections installed as part of the 500 kW factory rooftop solar system." },
    { src: "/assets/experience/smart-solar/rooftop-array.webp", alt: "Commercial rooftop photovoltaic array", caption: "Photovoltaic modules mounted across the factory roof to form the main generating array." },
    { src: "/assets/experience/smart-solar/cable-tray-routing.webp", alt: "Cable tray routing between photovoltaic module rows", caption: "Cable trays routed between module rows to organize and protect the electrical connections leading toward the inverters." },
    { src: "/assets/experience/smart-solar/pv-array-and-walkway.webp", alt: "Photovoltaic array and maintenance walkway", caption: "Completed module rows with service walkways maintained for safe installation, inspection and future maintenance." },
  ];
  const europeMedia: FeaturedMedia[] = [
    { src: "/assets/experience/europe-education/industry-visit.webp", alt: "Europ Education technical training group at an industrial facility", caption: "Technical training group during an energy and industrial facility visit in Italy." },
  ];
  const powercoContributions = [
    {
      number: "01",
      title: "Ontario electricity forecasting",
      detail:
        "Built a three-year Ontario electricity price forecast in Excel and Power Query. The mean absolute error was CAD 9.89/MWh.",
    },
    {
      number: "02",
      title: "Facility billing model",
      detail:
        "Developed a facility-level electricity billing model using IESO and Hydro One data to forecast costs and support invoice validation.",
    },
    {
      number: "03",
      title: "Market and procurement reporting",
      detail:
        "Prepared quarterly reports for senior leaders on Ontario electricity markets, energy policy, solar energy, battery materials and mining.",
    },
    {
      number: "04",
      title: "Solar and incentive evaluation",
      detail:
        "Evaluated 14 solar suppliers, reviewed 11 PPA/VPPA case studies and identified more than CAD 50 million in available incentives to support renewable-energy and procurement decisions.",
    },
  ];

  const powercoTools = [
    "Excel",
    "Power Query",
    "IESO Data",
    "Hydro One Data",
    "Energy Forecasting",
    "Billing Modelling",
    "Supplier Evaluation",
    "PPA/VPPA Analysis",
    "Senior Leadership Reporting",
  ];

  const telecomContributions = [
    {
      number: "01",
      title: "Equipment recycling and refurbishment",
      detail:
        "Coordinated suppliers and internal teams to recycle 22,000 ADSL units and refurbish 81,000 VDSL units for reuse.",
    },
    {
      number: "02",
      title: "Commercial evaluation and savings",
      detail:
        "Secured approximately US$120,000 in savings by comparing supplier proposals, negotiating terms and revising the business plan around tender requirements.",
    },
    {
      number: "03",
      title: "Process ownership and downtime reduction",
      detail:
        "Used standard operating procedures, RACI matrices and Gantt schedules to assign responsibility across 53 teams. Downtime from unassigned tasks fell by up to 66%.",
    },
    {
      number: "04",
      title: "Supplier issue resolution",
      detail:
        "Resolved 84% of 433 supplier issues through technical reviews, corrective action plans and cross-team follow-up.",
    },
    {
      number: "05",
      title: "Quality inspections and supplier acceptance",
      detail:
        "Supported reliable equipment acceptance by inspecting random samples of refurbished units for condition, functionality, accessories and packaging, then reviewing supplier trial output before approval.",
    },
    {
      number: "06",
      title: "Purchase orders and equipment acceptance",
      detail:
        "Managed acceptance records for 103,000 recovered devices from purchase order through Preliminary Acceptance Certificate (PAC) and Final Acceptance Certificate (FAC), coordinating suppliers, inspections, approvals and closeout documentation.",
    },
    {
      number: "07",
      title: "Supplier qualification and performance",
      detail:
        "Supported supplier registration, qualification and annual reviews. Documented improvement actions following management feedback.",
    },
    {
      number: "08",
      title: "Project and commercial coordination",
      detail:
        "Tracked supplier schedules, deliverables, requisitions, purchase orders, invoices and approvals. Reported risks, changes, progress and outstanding actions from meetings.",
    },
  ];

  const telecomTools = [
    "Technical Vendor Management",
    "Supplier Qualification",
    "Technical Review",
    "Commercial Review",
    "Product Inspections",
    "Corrective Actions",
    "Supplier Performance",
    "PO to PAC to FAC",
    "SOP Development",
    "RACI",
    "Gantt Planning",
    "Tender Requirements",
  ];

  const khaldaContributions = [
    {
      number: "01",
      title: "Medium-voltage fieldwork",
      detail:
        "Supported on-site electrical maintenance activities and gained practical exposure to medium-voltage distribution in an operating oil and gas environment.",
    },
    {
      number: "02",
      title: "Electrical machines and power equipment",
      detail:
        "Supported preventive and corrective maintenance activities involving electric motors, electric submersible pump (ESP) motors, power transformers and variable-speed drives (VSDs).",
    },
    {
      number: "03",
      title: "Field safety practices",
      detail:
        "Followed site HSE requirements while observing and supporting electrical maintenance work around operating field equipment.",
    },
  ];

  const khaldaTools = [
    "Medium-Voltage Systems",
    "Electrical Maintenance",
    "Preventive Maintenance",
    "Corrective Maintenance",
    "Transformers",
    "ESP Motors",
    "Variable Speed Drives",
    "Field Diagnostics",
    "HSE",
  ];

  const solarContributions = [
    {
      number: "01",
      title: "Factory rooftop solar installation",
      detail:
        "Helped position and mount photovoltaic modules across a factory roof while maintaining access paths for installation and future maintenance.",
    },
    {
      number: "02",
      title: "Electrical connections and inverter setup",
      detail:
        "Supported cable-tray routing, array and inverter cable connections, and inverter setup as the 500 kW system progressed through construction.",
    },
    {
      number: "03",
      title: "Testing, commissioning and site safety",
      detail:
        "Assisted with pre-commissioning checks and system testing while following rooftop HSE and electrical-safety requirements.",
    },
  ];

  const solarTools = [
    "Factory Rooftop Solar",
    "Module Placement",
    "Module Mounting",
    "Solar Cable Connections",
    "Inverter Setup",
    "System Testing",
    "Commissioning Support",
    "Site Safety",
  ];

  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <div className="experience-shell">
        <header className="experience-heading">
          <div>
            <p className="section-label section-label-light">Professional Experience</p>
            <h2 id="experience-title">Field operations<br />and procurement</h2>
          </div>
          <p>
            I started with solar installation and electrical maintenance. Since then, I’ve coordinated supplier work, forecast electricity costs and joined Ganotec’s industrial construction team.
          </p>
        </header>

        <nav className="role-nav" aria-label="Experience by employer">
          {careerIndex.map(item => <a key={item.href} href={item.href}>{item.title}</a>)}
        </nav>
        <article className="experience-role" id="role-ganotec" aria-labelledby="ganotec-title">
          <div className="experience-rail" aria-hidden="true"><span>01</span><div /><small>Role</small></div>
          <div className="experience-card">
            <header className="role-header">
              <div className="role-identity">
                <p className="role-group">Kiewit</p>
                <h3 id="ganotec-title">Field/Office Coordinator</h3>
                <p className="role-company">Ganotec District · Industrial construction</p>
              </div>
              <dl className="role-meta"><div><dt>Period</dt><dd>Nov 2026 to present</dd></div><div><dt>Department</dt><dd>Field Operations</dd></div></dl>
            </header>
            <div className="role-overview"><p className="role-overview-label">Role overview</p><p>I coordinate work between the field and office teams. The role covers drawing reviews, work plans, material deliveries and cost tracking.</p></div>
          </div>
        </article>
        <article className="experience-role" id="role-powerco" aria-labelledby="powerco-role-title">
          <div className="experience-rail" aria-hidden="true">
            <span>02</span>
            <div />
            <small>Role</small>
          </div>

          <div className="experience-card">
            <header className="role-header">
              <div className="role-identity">
                <p className="role-group">Volkswagen Group</p>
                <h3 id="powerco-role-title">Energy Markets and Battery Materials Procurement Co-op</h3>
                <p className="role-company">PowerCo Canada Inc. · St. Thomas, Ontario</p>
              </div>
              <dl className="role-meta">
                <div>
                  <dt>Period</dt>
                  <dd>Sep 2025 to Dec 2025</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Energy analysis | Procurement research</dd>
                </div>
              </dl>
            </header>

            <div className="role-overview">
              <p className="role-overview-label">Role overview</p>
              <p>
                I built a three-year price forecast and a model to check facility bills. I also compared 14 solar suppliers and briefed management on battery materials and electricity markets.
              </p>
            </div>

            <details className="role-fold"><summary>Forecast accuracy, procurement and supporting work</summary>
            <div className="role-metrics" aria-label="PowerCo selected results">
              <div>
                <strong>CAD 9.89</strong>
                <span>Mean absolute error per MWh for the three-year Ontario electricity price forecast.</span>
              </div>
              <div>
                <strong>CAD 50M+</strong>
                <span>Potential energy and industrial incentives reviewed for procurement planning.</span>
              </div>
              <div>
                <strong>14</strong>
                <span>Solar suppliers compared alongside 11 case studies of physical and virtual power purchase agreements.</span>
              </div>
            </div>

            <div className="role-body">
              <div className="role-contributions">
                <p className="role-subheading">Contributions</p>
                <div className="contribution-list">
                  {powercoContributions.map((item) => (
                    <div className="contribution-item" key={item.number}>
                      <span>{item.number}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="role-support">
                <div className="role-initiative">
                  <p className="role-subheading">Additional contribution</p>
                  <h4>Microsoft Copilot workshop</h4>
                  <p>
                    Led a Microsoft Copilot workshop for about 40 employees and managers on using AI in procurement.
                  </p>
                </div>
                <div className="role-tools">
                  <p className="role-subheading">Tools &amp; methods</p>
                  <div aria-label="PowerCo tools and methods">
                    {powercoTools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
              </aside>
            </div>
            <div className="role-evidence experience-media">
              <p className="role-subheading">PowerCo experience</p>
              <ProjectMediaCarousel media={powercoMedia} label="PowerCo Canada experience" />
            </div>
            </details>
          </div>
        </article>

        <article className="experience-role" id="role-telecom" aria-labelledby="telecom-role-title">
          <div className="experience-rail" aria-hidden="true">
            <span>03</span>
            <div />
            <small>Role</small>
          </div>

          <div className="experience-card experience-card-telecom">
            <header className="role-header">
              <div className="role-identity">
                <p className="role-group">Telecommunications Infrastructure</p>
                <h3 id="telecom-role-title">Technical vendor management<br />and supplier quality</h3>
                <p className="role-company">Telecom Egypt</p>
              </div>
              <dl className="role-meta">
                <div>
                  <dt>Location</dt>
                  <dd>Giza, Egypt</dd>
                </div>
                <div>
                  <dt>Period</dt>
                  <dd>Nov 2023 to Dec 2024</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Supplier quality | Technical operations</dd>
                </div>
              </dl>
            </header>

            <div className="role-overview">
              <p className="role-overview-label">Role overview</p>
              <p>
                I coordinated inspections and corrective actions with suppliers and 53 technical teams. We resolved 84% of 433 supplier issues and recovered 103,000 devices.
              </p>
            </div>

            <details className="role-fold"><summary>Supplier results and recovery savings</summary>
            <div className="role-metrics role-metrics-four" aria-label="Telecom Egypt selected results">
              <div>
                <strong>84%</strong>
                <span>Share of 433 supplier issues resolved through technical reviews and corrective actions.</span>
              </div>
              <div>
                <strong>Up to 66%</strong>
                <span>Reduction in downtime from unassigned tasks across 53 teams after clarifying responsibilities and schedules.</span>
              </div>
              <div>
                <strong>103,000</strong>
                <span>Recovered 22,000 ADSL units through recycling and 81,000 VDSL units through refurbishment.</span>
              </div>
              <div>
                <strong>≈ US$120K</strong>
                <span>Saved through supplier negotiations and a revised business plan for the equipment-recovery program.</span>
              </div>
            </div>

            <div className="role-body">
              <div className="role-contributions">
                <p className="role-subheading">Contributions</p>
                <div className="contribution-list">
                  {telecomContributions.map((item) => (
                    <div className="contribution-item" key={item.number}>
                      <span>{item.number}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="role-support">
                <div className="role-initiative">
                  <p className="role-subheading">Quality &amp; acceptance</p>
                  <h4>Supplier output verification</h4>
                  <p>
                    Performed random sample inspections on refurbished VDSL units and reviewed
                    supplier trial output, packaging and overall product conformity. Supported
                    supplier qualification and the PO to PAC to FAC acceptance process.
                  </p>
                </div>
                <div className="role-tools">
                  <p className="role-subheading">Tools &amp; methods</p>
                  <div aria-label="Telecom Egypt tools and methods">
                    {telecomTools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
              </aside>
            </div>
            </details>
          </div>
        </article>

        <article className="experience-role" id="role-khalda" aria-labelledby="khalda-role-title">
          <div className="experience-rail" aria-hidden="true">
            <span>04</span>
            <div />
            <small>Role</small>
          </div>

          <div className="experience-card experience-card-khalda">
            <header className="role-header">
              <div className="role-identity">
                <p className="role-group">Oil &amp; Gas Field Operations</p>
                <h3 id="khalda-role-title">Electrical Maintenance Intern</h3>
                <p className="role-company">Khalda Petroleum Company (Apache)</p>
              </div>
              <dl className="role-meta">
                <div>
                  <dt>Location</dt>
                  <dd>Matrouh, Egypt</dd>
                </div>
                <div>
                  <dt>Period</dt>
                  <dd>Aug 2022 to Sep 2022</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Electrical maintenance | Field HSE</dd>
                </div>
              </dl>
            </header>

            <div className="role-overview">
              <p className="role-overview-label">Role overview</p>
              <p>
                I assisted maintenance teams with field diagnostics and medium-voltage equipment servicing at an operating oil and gas site.
              </p>
            </div>

            <details className="role-fold"><summary>Equipment and maintenance training</summary>
            <div className="role-systems" aria-label="Khalda Petroleum equipment exposure">
              <div><span>01</span><strong>Medium-voltage systems</strong><p>Observed field diagnostics, inspection and maintenance activities involving medium-voltage electrical distribution equipment.</p></div>
              <div><span>02</span><strong className="role-system-title-long">Electric submersible pump systems</strong><p>Observed how electric submersible pump motors and associated electrical equipment support oil production.</p></div>
              <div><span>03</span><strong className="role-system-title-long">Power transformers</strong><p>Observed inspection and maintenance activities involving field power transformers and associated distribution equipment.</p></div>
              <div><span>04</span><strong>Variable-speed drives</strong><p>Reviewed VSD operation and maintenance practices used for motor control in field applications.</p></div>
            </div>

            <div className="role-body">
              <div className="role-contributions">
                <p className="role-subheading">Experience</p>
                <div className="contribution-list">
                  {khaldaContributions.map((item) => (
                    <div className="contribution-item" key={item.number}>
                      <span>{item.number}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="role-support">
                <div className="role-initiative">
                  <p className="role-subheading">Field context</p>
                  <h4>Maintenance in an operating environment</h4>
                  <p>
                    The field team demonstrated how site safety requirements shaped equipment inspections and maintenance at operating wells.
                  </p>
                </div>
                <div className="role-tools">
                  <p className="role-subheading">Equipment &amp; methods</p>
                  <div aria-label="Khalda Petroleum equipment and methods">
                    {khaldaTools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
              </aside>
            </div>
            <div className="role-evidence experience-media">
              <p className="role-subheading">Field training photo</p>
              <ProjectMediaCarousel media={khaldaMedia} label="Khalda Petroleum field training" />
              <a className="experience-certificate-link" href="/certificates/khalda-petroleum-electrical-training.pdf" target="_blank" rel="noreferrer">View Training Certificate <span>↗</span></a>
            </div>
            </details>
          </div>
        </article>

        <article className="experience-role" id="role-solar" aria-labelledby="solar-role-title">
          <div className="experience-rail" aria-hidden="true">
            <span>05</span>
            <div />
            <small>Role</small>
          </div>

          <div className="experience-card experience-card-solar">
            <header className="role-header">
              <div className="role-identity">
                <p className="role-group">Renewable Energy Installation</p>
                <h3 id="solar-role-title">Renewable Energy Intern</h3>
                <p className="role-company">Smart Solar Company</p>
              </div>
              <dl className="role-meta">
                <div>
                  <dt>Location</dt>
                  <dd>Cairo, Egypt</dd>
                </div>
                <div>
                  <dt>Period</dt>
                  <dd>Jul 2021 to Sep 2021</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Solar PV | Installation &amp; commissioning</dd>
                </div>
              </dl>
            </header>

            <div className="role-overview">
              <p className="role-overview-label">Role overview</p>
              <p>
                I assisted with installation and commissioning of a 500 kW industrial rooftop solar array. My work included module mounting, cable routing and connections, inverter setup and system testing under site safety procedures.
              </p>
            </div>

            <details className="role-fold"><summary>Installation work and site photos</summary>
            <div className="role-body">
              <div className="role-contributions">
                <p className="role-subheading">Experience</p>
                <div className="contribution-list">
                  {solarContributions.map((item) => (
                    <div className="contribution-item" key={item.number}>
                      <span>{item.number}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="role-support">
                <div className="role-initiative">
                  <p className="role-subheading">Project context</p>
                  <h4>Installation through commissioning</h4>
                  <p>
                    I followed the rooftop installation from the first module layout through electrical connections and final testing.
                  </p>
                </div>
                <div className="role-tools">
                  <p className="role-subheading">Systems &amp; methods</p>
                  <div aria-label="Smart Solar systems and methods">
                    {solarTools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
              </aside>
            </div>
            <div className="role-evidence experience-media">
              <p className="role-subheading">500 kW installation gallery</p>
              <ProjectMediaCarousel media={solarMedia} label="Smart Solar rooftop photovoltaic training" />
              <a className="experience-certificate-link" href="/certificates/smart-solar-training.pdf" target="_blank" rel="noreferrer">View Training Certificate <span>↗</span></a>
            </div>
            </details>
          </div>
        </article>

        <section id="role-additional" className="additional-experience" aria-labelledby="additional-experience-title">
          <header className="additional-experience-heading">
            <div>
              <p className="section-label section-label-light">Additional Experience</p>
              <h3 id="additional-experience-title">Commercial experience and international training</h3>
            </div>
            <p>
              I managed client budgets and pricing in a remote commercial role and studied industrial energy systems during technical visits in Italy.
            </p>
          </header>

          <div className="additional-experience-grid">
            <article className="additional-experience-card additional-commercial">
              <div className="additional-card-top">
                <span>Commercial &amp; data experience</span>
                <time>Jun 2024 to Mar 2025</time>
              </div>
              <h4>Media Buyer</h4>
              <p className="additional-company">Businex | London, United Kingdom | Remote</p>
              <p className="additional-copy">
                Managed advertising budgets across 14 clients, prepared quotations, set service
                prices, negotiated fees and tracked revenue, margins and return on investment.
              </p>
              <div className="additional-metrics" aria-label="Businex selected results">
                <div><strong>≈ US$10K</strong><span>Monthly advertising budget managed across client campaigns</span></div>
                <div><strong>14</strong><span>Client advertising accounts coordinated</span></div>
                <div><strong>≈ US$40K</strong><span>Combined monthly revenue tracked across the client portfolio</span></div>
              </div>
              <div className="additional-tags" aria-label="Businex skills">
                {[
                  "Excel",
                  "Budget Analysis",
                  "Pricing & Quotations",
                  "ROI Tracking",
                  "Margin Analysis",
                  "Client Coordination",
                ].map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="additional-experience-evidence experience-media media-buying-evidence">
                <p className="role-subheading">Campaign performance dashboards</p>
                <ProjectMediaCarousel media={mediaBuyerMedia} label="Media buying campaign results" />
              </div>
            </article>

            <article className="additional-experience-card additional-industry">
              <div className="additional-card-top">
                <span>International industry exposure</span>
                <time>Sep 2022</time>
              </div>
              <h4>Technical Training &amp; Industry Visits</h4>
              <p className="additional-company">EUROP.EDUCATION | Italy</p>
              <p className="additional-copy">
                Joined a short technical program with visits to HERA waste-to-energy, DALLARA,
                CEFLA and ESTRA solar facilities, gaining exposure to energy, industrial and
                automotive operating environments.
              </p>
              <div className="industry-visit-list" aria-label="Industry visits">
                <div><span>01</span><strong>HERA</strong><p>Waste-to-energy</p></div>
                <div><span>02</span><strong>DALLARA</strong><p>Automotive</p></div>
                <div><span>03</span><strong>CEFLA</strong><p>Industrial systems</p></div>
                <div><span>04</span><strong>ESTRA</strong><p>Solar energy</p></div>
              </div>
              <div className="additional-tags" aria-label="EUROP.EDUCATION areas">
                {[
                  "Technical Site Visits",
                  "Renewable Energy",
                  "Waste-to-Energy",
                  "Industrial Operations",
                  "Automotive Exposure",
                ].map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="additional-experience-evidence experience-media">
                <ProjectMediaCarousel media={europeMedia} label="Europ Education technical training" />
                <a className="experience-certificate-link" href="/certificates/automotive-renewable-energy-summer-school-italy.pdf" target="_blank" rel="noreferrer">View Training Certificate <span>↗</span></a>
              </div>
            </article>
          </div>
        </section>
      </div>
    </section>
  );
}

const ieeeProjectMedia: FeaturedMedia[] = [
  {
    src: "/assets/projects/ieee14/modified-network.png",
    alt: "Modified IEEE 14-bus benchmark system with the added line between Buses 6 and 11",
    caption: "Modified IEEE 14-bus network. The project added a line between Buses 6 and 11 and adjusted the system data for the study.",
  },
  {
    src: "/assets/projects/ieee14/pv-curves.png",
    alt: "Bus 11 PV curves comparing the base case and the Line 2-4 outage",
    caption: "Power-voltage curves at Bus 11 show how much additional load the network could support before voltage became unstable. Disconnecting Line 2-4 caused the curve to reach its limit earlier, reducing the system's stability margin.",
  },
  {
    src: "/assets/projects/ieee14/fault-summary.png",
    alt: "Thevenin impedances and calculated fault currents at Bus 6",
    caption: "Calculated fault currents at Bus 6. The three-phase solid fault produced the largest current at 39.873 kA, making it the most demanding case for equipment interrupting capacity in this study.",
  },
  {
    src: "/assets/projects/ieee14/atc-summary.png",
    alt: "Available transfer capability summary for the base and Line 2-4 tripped cases",
    caption: "Available transfer capability fell from 72.70 MW to 57.25 MW after Line 2-4 was disconnected. The lower value is the N-1 secure limit because the system must remain acceptable after the loss of one component.",
  },
];

function ProjectMediaCarousel({ media, label }: { media: FeaturedMedia[]; label: string }) {
  const [activeMedia, setActiveMedia] = useState(0);

  const changeMedia = (direction: number) => {
    setActiveMedia((current) => (current + direction + media.length) % media.length);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") changeMedia(-1);
    if (event.key === "ArrowRight") changeMedia(1);
  };

  return (
    <div
      className="project-media-carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label={`${label} image carousel`}
    >
      <div className="project-media-visual">
        <div className="project-media-frame">
          {media.map((item, index) => (
            <img
              key={item.src}
              className={index === activeMedia ? "is-active" : ""}
              src={item.src}
              alt={item.alt}
              loading="lazy"
            />
          ))}
        </div>
        {media.length > 1 && (
          <div className="project-media-arrows" aria-label="Project image controls">
            <button type="button" onClick={() => changeMedia(-1)} aria-label="Previous project image">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" onClick={() => changeMedia(1)} aria-label="Next project image">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        )}
      </div>
      <div className="project-media-footer" aria-live="polite">
        <div>
          <span>{String(activeMedia + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}</span>
          <p>{media[activeMedia].caption}</p>
        </div>
        {media.length > 1 && (
          <div className="project-media-dots" aria-label="Choose a project image">
            {media.map((item, index) => (
              <button
                key={item.src}
                className={index === activeMedia ? "is-active" : ""}
                type="button"
                aria-label={`Show image ${index + 1}`}
                aria-current={index === activeMedia ? "true" : undefined}
                onClick={() => setActiveMedia(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

type ProjectDetail = {
  title: string;
  detail: string;
};

type ProjectCaseData = {
  id: string;
  number: string;
  category: string;
  date: string;
  context: string;
  title: string;
  overview: string;
  role: string;
  tools: string;
  media: FeaturedMedia[];
  metrics: { value: string; label: string }[];
  objectiveTitle: string;
  objective: string;
  details: ProjectDetail[];
  methods: string[];
  links: { label: string; href: string }[];
};

function ProjectChapterHeader({ number, category, date }: { number: string; category: string; date: string }) {
  return (
    <div className="project-chapter-banner">
      <div className="project-chapter-number">
        <span>Project</span>
        <strong>{number}</strong>
      </div>
      <div className="project-chapter-category">
        <span>Major case study</span>
        <strong>{category}</strong>
      </div>
      <div className="project-chapter-date">
        <span>Completed</span>
        <strong>{date}</strong>
      </div>
    </div>
  );
}

function ProjectEndMarker({ number }: { number: string }) {
  return (
    <div className="project-end-marker" aria-hidden="true">
      <span>End of Project {number}</span>
      <i />
      <strong>Next case study below</strong>
    </div>
  );
}

const dataCenterDeliveryProject: ProjectCaseData = {
  id: "data-center-delivery",
  number: "01",
  category: "Project Delivery & Controls",
  date: "September 2026",
  context: "Independent AI-Assisted Portfolio Simulation | Fictional 1 MW Data Centre",
  title: "Data-Centre Electrical Project Delivery & Controls",
  overview:
    "I planned the electrical work for a fictional 1 MW data centre, from purchasing through commissioning. I used the schedule and budget to test how a late switchgear shipment would affect handover. All costs and dates are simulated.",
  role: "Independent project owner and analyst",
  tools: "Excel | ProjectLibre | Python | CPM Scheduling",
  media: [
    {"src": "/studies/p02-switchgear-schedule-recovery/chart.webp", "alt": "Baseline completion was workday 218. The delay moved it to 233 and the recovery proposal brought it to 223.", "caption": "Baseline completion was workday 218. The delay moved it to 233 and the recovery proposal brought it to 223."},
    {
      src: "/assets/projects/data-center-controls/baseline.webp",
      alt: "ProjectLibre baseline schedule for the simulated data-centre electrical project",
      caption: "ProjectLibre baseline showing the logic-linked delivery schedule from design and procurement through installation, commissioning and closeout. The imported schedule contains 43 activities over 218 working days.",
    },
    {
      src: "/assets/projects/data-center-controls/dashboard-overview.webp",
      alt: "Excel dashboard summarizing schedule, cost and earned-value controls",
      caption: "Excel controls dashboard summarizing the fictional cost baseline, management reserve, schedule status and earned-value indicators used for the reporting exercise.",
    },
    {
      src: "/assets/projects/data-center-controls/dashboard-controls.webp",
      alt: "Excel dashboard for procurement, risk, issues and change records",
      caption: "Control dashboard connecting procurement status, risks, issues, actions and change records so schedule and cost effects can be reviewed together.",
    },
    {
      src: "/assets/projects/data-center-controls/delay-scenario.webp",
      alt: "ProjectLibre schedule showing a simulated 15-day switchgear manufacturing delay",
      caption: "Delay scenario showing how a simulated 15-day switchgear manufacturing delay affected downstream electrical installation and project completion activities.",
    },
    {
      src: "/assets/projects/data-center-controls/recovery-scenario.webp",
      alt: "ProjectLibre recovery schedule reducing the simulated switchgear delay",
      caption: "Recovery scenario proposing CAD 45,000 of additional resources and sequencing changes to recover 10 of the 15 delayed days. All values are part of the fictional simulation.",
    },
  ],
  metrics: [
    { value: "43", label: "Logic-linked schedule activities" },
    { value: "218 days", label: "Verified baseline working duration" },
    { value: "CAD 5.505M", label: "Fictional distributed cost baseline" },
    { value: "10 days", label: "Recovery proposed for a simulated 15-day delay" },
  ],
  objectiveTitle: "Could a faster switchgear delivery keep the handover on schedule?",
  objective:
    "The scope covers electrical works and enabling interfaces rather than the full facility, land, cooling plant or IT systems. A CAD 5.505 million distributed baseline and CAD 550,500 management reserve were used to demonstrate planning controls. A fictional reporting cutoff produced CPI 0.907 and SPI 0.950, which triggered forecast and recovery analysis.",
  details: [
    { title: "Switchgear recovery", detail: "The CAD 45,000 proposal recovered 10 of 15 workdays in the simulation. The factory would need to raise throughput by 65.1% to meet that schedule. I would hold approval until the supplier demonstrates capacity and the sponsor confirms funding." },
    { title: "Scope and responsibilities", detail: "Prepared the charter, scope boundaries, work-breakdown structure, responsibility matrix and communication plan so ownership and exclusions were explicit." },
    { title: "Schedule and project controls", detail: "Built a logic-linked critical-path schedule, cost baseline, earned-value snapshot and Python cross-checks, then verified the schedule scenarios in ProjectLibre." },
    { title: "Procurement and delivery records", detail: "Created a procurement tracker, bid comparison, document register, risk register, issue and action log, change register and handover checklist." },
    { title: "Delay and recovery analysis", detail: "Modelled a 15-day switchgear manufacturing delay and documented a recovery proposal that regained 10 days for a fictional CAD 45,000 cost." },
  ],
  methods: ["Project Charter", "Scope Definition", "WBS", "RACI", "Critical Path Method", "Earned Value", "Procurement Tracking", "Risk Register", "Change Control", "Commissioning & Closeout", "Python Verification"],
  links: [
    { label: "Updated analysis · Switchgear recovery", href: "/studies/p02-switchgear-schedule-recovery/index.html" },
    { label: "One-page brief (PDF)", href: "/studies/p02-switchgear-schedule-recovery/brief.pdf" },
    { label: "View One-Page Project Brief", href: "/reports/data-center-delivery-project-brief.pdf" },
    { label: "View Management Plan", href: "/reports/data-center-delivery-management-plan.pdf" },
    { label: "View Concepts & Calculations", href: "/reports/data-center-delivery-concepts-and-calculations.pdf" },
    { label: "View Completion Record", href: "/reports/data-center-delivery-completion-record.pdf" },
    { label: "Download Excel Controls", href: "/downloads/data-center-project-controls.xlsx" },
    { label: "View Python Control Model", href: "/code/data-center-project-controls.py" },
  ],
};

const aiTelecomRecoveryProject: ProjectCaseData = {
  id: "ai-telecom-recovery",
  number: "01",
  category: "AI, Data & Technical Operations",
  date: "September 2026",
  context: "Independent AI-Assisted Portfolio Prototype | Fictional Telecom Company | Synthetic Data",
  title: "AI-Assisted Telecom Service Recovery",
  overview:
    "I built a prototype that suggests guidance for telecom service requests and flags cases for specialist review. A person makes the final decision. I tested it with synthetic cases, so the results describe the prototype rather than live customer outcomes.",
  role: "Independent project owner, developer and tester",
  tools: "Python | Salesforce | Power BI | SQL | Jira | Miro",
  media: [
    {"src": "/studies/p06-telecom-service-recovery/chart.webp", "alt": "Mismatches per 34 examples were 8 for outage, 7 for Wi-Fi, 5 for equipment, 3 for billing and 2 each for appointments and out-of-scope cases.", "caption": "Mismatches per 34 examples were 8 for outage, 7 for Wi-Fi, 5 for equipment, 3 for billing and 2 each for appointments and out-of-scope cases."},
    {
      src: "/assets/projects/telecom-ai/powerbi-dashboard.webp",
      alt: "Power BI dashboard analysing 600 synthetic telecom service cases",
      caption: "Power BI report built over 600 synthetic service cases. The unfiltered view shows 259 repeat cases, a 43.17% repeat-case rate, 113 open cases and mean handling time of 13.5 minutes.",
    },
    {
      src: "/assets/projects/telecom-ai/salesforce-review-flow.webp",
      alt: "Salesforce screen flow for reviewing AI-assisted service guidance",
      caption: "Salesforce review flow that presents the case and proposed guidance to a human reviewer before any decision is recorded. The prototype does not send customer messages or close cases automatically.",
    },
    {
      src: "/assets/projects/telecom-ai/salesforce-decision-flow.webp",
      alt: "Salesforce workflow branches for approval, rejection and specialist referral",
      caption: "Decision branches for approval, rejection and specialist referral, including internal comments and follow-up task creation for escalated cases.",
    },
    {
      src: "/assets/projects/telecom-ai/approval-invalidation.webp",
      alt: "Salesforce flow that invalidates approval after AI guidance changes",
      caption: "Governance control that invalidates an earlier approval when monitored guidance fields change, requiring the case to return to review instead of retaining a stale decision.",
    },
    {
      src: "/assets/projects/telecom-ai/customer-journey.webp",
      alt: "Miro customer journey for the fictional telecom service-recovery process",
      caption: "Miro journey map connecting customer goals and pain points with the proposed support experience, backstage systems, owners and service measures across five stages.",
    },
    {
      src: "/assets/projects/telecom-ai/jira-board.webp",
      alt: "Jira board showing 16 completed prototype tasks",
      caption: "Jira board used to track 16 implementation and validation tasks through planning, development, review and completion. Technical evidence was retained separately from task status.",
    },
  ],
  metrics: [
    { value: "83.3%", label: "Original accuracy on 30 synthetic held-out cases" },
    { value: "600", label: "Unique synthetic operational cases analysed" },
    { value: "25", label: "Automated tests passed" },
    { value: "6", label: "Synthetic Salesforce cases used for workflow testing" },
  ],
  objectiveTitle: "Support faster case triage while keeping a human responsible for the decision.",
  objective:
    "The local engine uses term frequency-inverse document frequency text vectors and class centroids to classify cases, retrieve guidance, create a redacted extractive summary and flag escalation conditions. Similarity is treated as a matching score, not a confidence probability. The prototype deliberately excludes automated customer messages, credits, technician dispatch and case closure.",
  details: [
    { title: "Topic accuracy and specialist referrals", detail: "The original classifier scored 25/30 (83.3%). The revised version scored 28/30 on that regression set. On the separate 204-case topic benchmark, both versions scored 177/204 (86.76%), below the 90% goal. All 44 known critical cases triggered referral." },
    { title: "Classification and guidance", detail: "Built a local Python engine for case classification, approved-knowledge retrieval, extractive summaries, escalation checks and timestamped review logging without a generative API." },
    { title: "Human review and governance", detail: "Configured Salesforce fields and review flows for approval, rejection and specialist referral, then tested changed-case protection, approval invalidation and limited-reviewer access." },
    { title: "Analytics and verification", detail: "Created a Power BI report over 600 synthetic cases and confirmed unique case IDs, repeat-case counts and filter results with independent SQL checks." },
    { title: "Delivery and business analysis", detail: "Mapped the customer journey in Miro, tracked 16 tasks in Jira and prepared an illustrative financial scenario and decision brief for portfolio demonstration only." },
  ],
  methods: ["TF-IDF Classification", "Knowledge Retrieval", "Human-in-the-Loop Review", "Salesforce Screen Flows", "Approval Invalidation", "Power BI", "DAX", "SQL Validation", "Automated Testing", "Jira", "Miro", "Financial Scenario Analysis"],
  links: [
    { label: "Updated analysis · Topic accuracy and specialist referrals", href: "/studies/p06-telecom-service-recovery/index.html" },
    { label: "One-page brief (PDF)", href: "/studies/p06-telecom-service-recovery/brief.pdf" },
    { label: "View Project Record", href: "/reports/ai-telecom-recovery-project-record.pdf" },
    { label: "View Design Basis", href: "/reports/ai-telecom-recovery-design-basis.pdf" },
    { label: "View Decision Brief", href: "/reports/ai-telecom-recovery-decision-brief.pdf" },
    { label: "Download Financial Model", href: "/downloads/ai-telecom-recovery-financial-model.xlsx" },
    { label: "View Python Assistance Engine", href: "/code/ai-telecom-recovery-engine.py" },
    { label: "View SQL Analysis", href: "/code/ai-telecom-recovery-analysis.sql" },
  ],
};

const batteryProject: ProjectCaseData = {
  id: "06",
  number: "01",
  category: "EV Batteries & Charging Systems",
  date: "Sep 2022 to Jul 2023",
  context: "AASTMT | Bachelor Graduation Project",
  title: "60 V Battery Swapping Station for Electric Scooters",
  overview:
    "Led a four-person team to design and build a three-bay station where electric-scooter users could exchange a discharged battery for a fully charged one. Mechanical and electrical interlocks controlled access to each chamber, while circuit breakers, relays, voltage monitoring and temperature protection supported safe charging and battery exchange.",
  role: "Project lead | Four-person team",
  tools: "ETAP | AutoCAD | Proteus | Embedded Control",
  media: [
    {
      src: "/assets/featured/battery-prototype.jpg",
      alt: "Completed three-bay battery swapping station prototype beside an electric scooter",
      caption: "Working station with three individual battery chambers beside the electric scooter used for testing. Each chamber could store and charge a replacement battery while interlocks controlled access during the exchange process.",
    },
    {
      src: "/assets/featured/battery-schematic.png",
      alt: "Battery swapping station charging, sensing and control schematic",
      caption: "Control schematic showing how the chargers, sensors, relays and chamber locks were connected so a battery could be charged, monitored and released only under safe operating conditions.",
    },
  ],
  metrics: [
    { value: "60 V", label: "Lithium-ion scooter battery system" },
    { value: "3 bays", label: "Protected charging chambers" },
    { value: "45°C", label: "Automatic charging cut-off threshold" },
  ],
  objectiveTitle: "Reduce charging delay while protecting batteries during unattended operation.",
  objective:
    "The station was designed around a 60 V lithium-ion scooter battery. Each chamber combined charging, voltage and temperature monitoring, locking, isolation and status control. The team also completed electrical drawings, protection and load work, prototype testing and business analysis.",
  details: [
    { title: "Battery charging and protection", detail: "Integrated 71.4 V, 4 A chargers with branch protection, relays and battery isolation for three charging chambers." },
    { title: "Thermal and voltage monitoring", detail: "Monitored battery condition during charging and disconnected a battery when temperature reached the 45°C threshold." },
    { title: "Secure chamber operation", detail: "Used voltage sensing, limit switches, relays and solenoid locks to coordinate battery acceptance, charging and release." },
    { title: "Prototype validation", detail: "Developed and tested a preliminary model before integrating the full physical station, control hardware and electric scooter." },
  ],
  methods: ["Lithium-ion Battery System", "Charging Protection", "Voltage Monitoring", "Temperature Monitoring", "Electrical SLD", "ETAP Load & Protection Work", "PCB Design", "Prototype Validation"],
  links: [{ label: "View Control Schematic", href: "/reports/battery-system-schematic.pdf" }],
};

const revitProject: ProjectCaseData = {
  id: "03",
  number: "01",
  category: "Electrical Design & BIM",
  date: "June 2026",
  context: "Revit MEP Electrical Design Project",
  title: "Revit MEP Electrical Parking Design",
  overview:
    "Modelled and coordinated the electrical systems for a parking facility, resolved interferences, modified electrical families and issued a 12-sheet drawing package.",
  role: "Individual design project",
  tools: "Revit MEP | BIM Coordination | Drawing Production",
  media: [
    {
      src: "/assets/featured/revit-3d.png",
      alt: "Revit three-dimensional electrical conduit coordination drawing",
      caption: "Three-dimensional Revit view showing how conduit routes for multiple electrical systems were coordinated through the parking level to prevent overlaps with other modelled services.",
    },
    {
      src: "/assets/featured/revit-total-plan.png",
      alt: "Revit parking electrical total plan drawing",
      caption: "Combined plan used to compare the main electrical routes in one view, resolve clashes and coordinate the parking-level installation.",
    },
    {
      src: "/assets/featured/revit-legend.png",
      alt: "Revit electrical symbols, schedules and legend sheet",
      caption: "Documentation sheet defining the electrical symbols, schedules, tags and equipment information used throughout the drawing set.",
    },
  ],
  metrics: [
    { value: "12 sheets", label: "Coordinated drawing package" },
    { value: "7 systems", label: "Lighting, emergency lighting, fire alarm, security, receptacles, cable trays and conduit" },
    { value: "3D BIM", label: "Model-based coordination" },
    { value: "A3", label: "Drawing-sheet size used for the issued package" },
  ],
  objectiveTitle: "Coordinate a complete parking electrical model and drawing set.",
  objective:
    "The project covered lighting, emergency lighting, fire alarm, security, receptacles, cable trays and conduit routing. Model coordination focused on clear routing, interference resolution, usable families and consistent construction documentation.",
  details: [
    { title: "Lighting and emergency systems", detail: "Developed lighting layouts and emergency-lighting coverage within the coordinated parking model." },
    { title: "Power and low-voltage systems", detail: "Modelled receptacles, fire alarm and security layouts with system-specific plans and tags." },
    { title: "Containment routing", detail: "Routed cable trays and conduits, then checked interferences against the model and adjusted routes where required." },
    { title: "Drawing production", detail: "Created and modified electrical families, schedules, legends and equipment data for a 12-sheet issue set." },
  ],
  methods: ["Lighting Design", "Emergency Lighting", "Fire Alarm", "Security", "Receptacles", "Cable Trays", "Conduit Routing", "Family Modification", "Interference Resolution", "Schedules & Tags"],
  links: [
    { label: "View Drawing Set", href: "/reports/revit-electrical-drawing-set.pdf" },
    { label: "View Course Certificate", href: "/certificates/revit-mep-electrical-certificate.pdf" },
  ],
};

const caseSummaries: Record<string, string[]> = {
  "data-center-delivery": [
    "Test whether a supplier recovery plan could protect a simulated data centre handover.",
    "Compared three ProjectLibre schedules against the 218-workday baseline and checked supplier output and funding in Excel.",
    "The simulated CAD 45,000 recovery plan regained 10 of 15 lost workdays. It required a 65.1% production increase and still left handover five workdays late."
  ],
  "ai-telecom-recovery": [
    "Prevent routine replies when a service request needs specialist review.",
    "Tested the offline assistant on synthetic requests, scoring topic classification separately from referral decisions.",
    "All 44 known critical cases triggered referral. Topic accuracy was 177/204 (86.76%), below the 90% target."
  ],
  "01": [
    "Find the operating limits of a modified IEEE 14-bus network.",
    "Led a two-person study using PSAT for power flow and MATLAB for fault and network calculations. Tested line outages and voltage support.",
    "Losing line 2–4 reduced the secure additional transfer from 72.70 MW to 57.25 MW. The calculated three-phase fault current at Bus 6 was 39.873 kA."
  ],
  "02": [
    "Determine which overcurrent relay should operate first for a downstream fault.",
    "Used ETAP load flows and fault currents to coordinate six relay positions and check current-transformer selection.",
    "The study established a grading interval of about 0.4 seconds between successive relay positions."
  ],
  "13": [
    "Supply 975 MW at minimum modelled fuel cost within generator limits.",
    "Compared incremental costs and held Unit 1 at its 450 MW maximum while dispatching the other two units.",
    "Units 2 and 3 supplied 325 MW and 200 MW. Their incremental costs matched at $9.40/MWh."
  ],
  "03": [
    "Fit lighting, power and low-current services into a shared parking level.",
    "Coordinated conduit and tray routes in Revit MEP, resolved interferences and revised electrical families.",
    "Produced a 12-sheet drawing package linking the coordinated model to plans and service layouts."
  ],
  "04": [
    "Follow a building design from load estimates to coordinated distribution drawings.",
    "Worked through low- and medium-voltage exercises covering sources, protection, cable selection, lighting and earthing.",
    "Completed two certified 24-hour training phases and documented how source and protection choices affect panel schedules and layouts."
  ],
  "05": [
    "Make each motor connection traceable from the schematic to the panel.",
    "Matched feeder tags, starters and terminals to the AutoCAD Electrical panel layout.",
    "Documented 14 three-phase feeders for pumps and agitators rated from 0.2 to 3.7 kW."
  ],
  "14": [
    "Compare how electrical energy translates into light, traction and heat.",
    "Calculated luminous flux, traction energy and heating power for different resistor connections.",
    "The traction example required 38.24 Wh/t-km. Reconnecting the same heaters from series to parallel raised calculated power from 1 to 16 kW."
  ],
  "autocad-building-lighting-power-design": [
    "Coordinate residential lighting and socket circuits.",
    "Mapped switches, luminaires and receptacles to circuit routes and distribution boards in AutoCAD.",
    "Produced separate lighting and power plans with consistent board locations."
  ],
  "06": [
    "Reduce scooter downtime by exchanging a discharged 60 V battery for a charged one.",
    "Led a four-person team that combined mechanical interlocks, electrical protection and embedded monitoring in a physical prototype.",
    "Built a three-bay swapping station with controlled access and a 45 °C charging cut-off threshold."
  ],
  "07": [
    "Connect converter switching decisions to voltage and current behaviour.",
    "Analysed buck-boost duty ratio, applied Clarke and Park transformations and modelled an inverter in Simulink.",
    "Mapped all eight inverter switching states and showed how three-phase signals can be represented in a rotating frame."
  ],
  "08": [
    "Study independent control of motor torque and magnetic flux for EV traction.",
    "Modelled a permanent-magnet motor in rotating coordinates and connected speed and current control loops in Simulink.",
    "The team model linked the speed command to two current loops, the inverter and the motor using a Tesla Model 3 application case."
  ],
  "09": [
    "Study how an EV charger should respond as the battery reaches its voltage limit.",
    "Modelled the three-phase converter, battery and current and voltage controllers in MATLAB and Simulink.",
    "The simulated controller changed from constant-current charging to voltage regulation as the battery approached its upper voltage limit."
  ],
  "10": [
    "Investigate the twice-line-frequency power ripple in a single-phase charger.",
    "Modelled grid synchronisation and voltage and current control with an active decoupling circuit.",
    "The simulation traced the ripple path and showed where the additional circuit could absorb fluctuating power before it reached the battery."
  ],
  "11": [
    "Determine how the secondary bridge changes an isolated converter’s control requirements.",
    "Compared simulated current and voltage waveforms with a controlled secondary bridge and a diode rectifier.",
    "The single-active-bridge model eliminated secondary gate control. The dual-active-bridge model retained phase-shift control between bridges."
  ],
  "12": [
    "Connect cell behaviour to EV pack sizing and driving demand.",
    "Compared three cell chemistries, modelled two RC branches and simulated urban and highway cycles in MATLAB.",
    "In the 110S72P highway simulation, state of charge fell from 50% to 48.29%. The modular sizing exercise used a separate configuration."
  ],
  "power-electronics-dc-dc-converters": [
    "Compare ways to raise and lower DC voltage.",
    "Studied buck, boost, buck-boost and Ćuk circuits in Proteus and Simulink.",
    "Documented switching behaviour alongside circuit and printed-circuit-board layouts."
  ],
  "bidirectional-electrical-drives": [
    "Explain how braking energy can return to a drive’s supply.",
    "Compared dual converters and bidirectional DC conversion.",
    "Traced the change in power direction between motoring and regenerative braking."
  ],
  "wind-turbine-design-testing": [
    "Estimate how rotor output changes with wind speed.",
    "Used the NACA 4412 airfoil in QBlade and compared lift and drag with rotor operating conditions.",
    "Produced simulated power estimates and calculated energy and power coefficients from physical turbine tests."
  ],
  "12-v-pv-battery-charging-system": [
    "Run a DC motor from stored solar energy.",
    "Connected a photovoltaic module to a 12 V battery and tested charging and motor operation.",
    "The physical setup powered the motor from the charged battery."
  ],
  "sustainable-building-circular-economy-studies": [
    "Determine how orientation and materials influence building heat gain.",
    "Compared physical models using thermal images, solar data and calculated thermal transmittance.",
    "Related measured surface temperatures to heat transfer and compared material choices through a circular-economy assessment."
  ],
  "15": [
    "Determine how image noise affects boundary detection.",
    "Added Gaussian noise and compared Sobel, Prewitt, Laplacian of Gaussian and Canny detectors in MATLAB.",
    "Produced error curves across noise levels and documented line and circle detection in a separate Hough transform study."
  ],
  "pic-digital-stopwatch": [
    "Build a microcontroller-based stopwatch.",
    "Programmed a PIC16F877A in C and checked timing and display logic in Proteus.",
    "Assembled a working physical prototype after circuit simulation."
  ],
  "uav-cloud-seeding-wildfire-prevention": [
    "Assess potential uses of drones in wildfire-risk planning for Fort McMurray.",
    "Reviewed cloud seeding and automated environmental monitoring as a team.",
    "Co-authored a proposal and white paper. The work did not measure wildfire reduction in the field."
  ],
  "matlab-logic-dynamic-system-studies": [
    "Encode a hidden square by changing one coin on an 8 × 8 board.",
    "Implemented six-bit parity checks and exclusive-OR logic in MATLAB.",
    "The second player could recover the hidden location from the changed board state."
  ],
  "wireless-robotic-arm": [
    "Position a robotic arm remotely with a joystick.",
    "Sent commands over Bluetooth and converted them into servo pulses in Arduino C++.",
    "The 3D-printed arm translated joystick movements into joint positions."
  ],
  "p00": [
    "Keep the estimated voltage drop within the 5% study limit after allowing for route uncertainty.",
    "Checked 909 device records and 85 branch circuits against 32 AutoCAD sheets. Applied a 0.50 percentage point allowance.",
    "Upsizing 13 branches reduced the highest screened drop from 5.326% to 4.931%, leaving 0.069 percentage points of margin."
  ],
  "p01": [
    "Check whether all 100 rack feeds could meet the 98% bypass voltage target.",
    "Combined seven ETAP panel load flows with branch drops from coordinated Revit circuits to calculate 700 rack estimates.",
    "With balanced sharing, a trial transformer tap increased the number of feeds meeting the target from 45 to 100. Transfer and protection checks remain open."
  ],
  "p03": [
    "Deliver 1,350 kWh to 12 vehicles by 06:00 despite late arrivals.",
    "Compared grid capacity and storage options, then tested charging schedules with vehicle taper at one-minute intervals.",
    "A 150 kW connection fell 162.5 kWh short in ten hours even without taper. The 200 kW early charging simulation met the deadline with taper."
  ],
  "p04": [
    "Reduce the monthly electricity bill while completing 600 kWh of flexible work each day.",
    "Compared production schedules under an Ontario tariff and replayed 9,840 individual interruptions at two demand levels.",
    "The earlier schedule cut the simulated June bill by CAD 4,386.91 (16.21%). All interruption cases met the energy target, but higher demand reduced spare capacity."
  ],
  "p5a": [
    "Choose a capacity forecast for different prediction horizons.",
    "Checked 636 measured discharges from four NASA cells and compared four methods across 8,544 predictions.",
    "The latest measurement had the lowest one-step error at 11.05 mAh. A recent trend led at five, ten and twenty steps in the extended evaluation."
  ],
  "p5b": [
    "Check the temperature and efficiency margins of a 5 V, 2 A buck converter.",
    "Routed a two-layer KiCad board and evaluated 115,968 operating points across the output tolerance.",
    "The highest modelled junction temperature was 99.3 °C at 5.25 V. Minimum full-load efficiency was 74.48% at 4.75 V, below the 80% goal. Bench tests remain open."
  ],
  "p07": [
    "Determine when recovering 35 workdays justifies a CAD 175,000 UPS premium.",
    "Compared three delivery strategies and evaluated demand timing and pricing over 3,000 paired trials.",
    "At a fixed premium, the mean gain of CAD 10,937 for July 5 demand became a CAD 3,735 loss for July 19. With a variable premium, the July 5 mean was a CAD 15,783 loss."
  ]
};

function ProjectSummary({ code }: { code: string }) {
  const lines = caseSummaries[code];
  return (
    <dl className="case-summary" aria-label="Project summary">
      {["Objective", "Method", "Result"].map((label, i) => (
        <div key={label}><dt>{label}</dt><dd>{lines[i]}</dd></div>
      ))}
    </dl>
  );
}

function ProjectGallery({ media, label }: { media: FeaturedMedia[]; label: string }) {
  const [active, setActive] = useState(0);
  const item = media[active];
  const move = (step: number) => setActive((index) => (index + step + media.length) % media.length);
  return (
    <figure className="gallery" data-figures={JSON.stringify(media)} aria-label={label}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <a className="gallery-image" href={item.src} data-inspect={active} aria-label={"Enlarge " + item.alt}>
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      </a>
      <div className="gallery-tools">
        <a href={item.src} data-inspect={active} aria-label={"Inspect " + item.alt}>Enlarge ↗</a>
        {media.length > 1 && (
          <div>
            <button type="button" aria-label="Previous project image" onClick={()=>move(-1)}>←</button>
            <span>{active+1} / {media.length}</span>
            <button type="button" aria-label="Next project image" onClick={()=>move(1)}>→</button>
          </div>
        )}
      </div>
      <figcaption aria-live="polite">{item.caption}</figcaption>
      {media.length>1 && <div className="gallery-strip" aria-label="Choose a figure">
        {media.map((slide,index)=>(
          <button type="button" key={slide.src} aria-pressed={active===index} aria-label={"Show " + slide.alt}
            title={slide.alt} onClick={()=>setActive(index)}>
            <img loading="lazy" decoding="async" alt="" src={slide.src} />
          </button>
        ))}
      </div>}
    </figure>
  );
}

function ProjectCaseStudy({ project }: { project: ProjectCaseData }) {
  return (
    <article id={`project-${project.id}`} className="project-case-study project-case-study-secondary" data-project={project.id} aria-labelledby={`project-${project.id}-title`}>
      <ProjectChapterHeader number={project.number} category={project.category} date={project.date} />
      <header className="project-case-header">
        <div>
          <p className="project-case-context">{project.context}</p>
          <h3 id={`project-${project.id}-title`}>{project.title}</h3>
        </div>
        <div className="project-case-summary">
          <p className="project-summary-label">Project overview</p>
          <p>{project.overview}</p>
          <dl>
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Tools</dt><dd>{project.tools}</dd></div>
          </dl>
        </div>
      </header>
      <ProjectSummary code={project.id} />
      <div className="project-case-visual">
        <ProjectGallery media={project.media} label={project.title} />
      </div>
      <div className={`project-results project-results-${project.metrics.length}`} aria-label={`${project.title} selected facts`}>
        {project.metrics.map((metric, index) => (
          <div key={metric.label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{metric.value}</strong><p>{metric.label}</p></div>
        ))}
      </div>
      <div className="project-analysis-grid">
        <div className="project-problem">
          <p className="project-block-label">System and objective</p>
          <h4>{project.objectiveTitle}</h4>
          <p>{project.objective}</p>
          <div className="project-report-links">
            {project.links.map((link) => (
              <a className="project-report-link" href={link.href} target="_blank" rel="noreferrer" key={link.href}>
                {link.label}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </a>
            ))}
          </div>
        </div>
        <div className="project-analysis-list">
          {project.details.map((item, index) => (
            <div key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h4>{item.title}</h4><p>{item.detail}</p></div>
            </div>
          ))}
        </div>
      </div>
      <footer className="project-methods">
        <p className="project-block-label">Engineering methods and systems</p>
        <div>{project.methods.map((method) => <span key={method}>{method}</span>)}</div>
      </footer>
      <ProjectEndMarker number={project.number} />
    </article>
  );
}

const schneiderSessions = [
  { title: "Network strategy", detail: "Building types, electrical distribution strategy, design stages, load estimation, power-source planning and transformer considerations." },
  { title: "Backup and zoning", detail: "Generators, UPS, central-battery and rotary-UPS options, load types, circuit configurations, protection categories and zoning." },
  { title: "LV protection", detail: "Switching devices, circuit-breaker types, selectivity or discrimination and cascading principles." },
  { title: "Switchgear and space", detail: "LV switchgear configuration, electrical-room space planning and NEC Article 110 examples." },
  { title: "Small-power design", detail: "Small-power distribution, coordination with other MEP disciplines and panel-schedule development." },
  { title: "Lighting distribution", detail: "Lighting-distribution strategy, fixture selection and DIALux training exercises." },
  { title: "Cables and SLDs", detail: "Cable construction, busway categories, voltage-drop and short-circuit calculations, raceways and single-line diagrams." },
  { title: "Earthing and safety", detail: "Direct and indirect contact protection, earthing schemes, earthing grids and practical earthing experiments." },
];

const schneiderPhaseTwoTopics = [
  { title: "Medium-voltage switchgear and substations", detail: "Reviewed medium-voltage distribution configurations, switchgear classifications, ring main units, gas-insulated and air-insulated arrangements, service continuity and IEC 62271-200 concepts." },
  { title: "Coordinated design development", detail: "Worked through basis-of-design, design-development and detailed-design deliverables, including single-line diagrams, panel schedules, cable sizing, voltage drop and equipment layouts." },
  { title: "Motor control and starting", detail: "Studied motor-control centres, motor starters, protection considerations and their relationship to building electrical distribution." },
  { title: "Power quality and power-factor correction", detail: "Reviewed harmonic sources, resonance, filtering approaches, capacitor-bank selection and detuned-reactor applications for power-factor correction." },
  { title: "Outdoor lighting", detail: "Covered street, parking, tunnel, obstruction and landscape lighting, with DIALux-based configuration and lighting-evaluation exercises." },
  { title: "Lightning and surge protection", detail: "Reviewed risk assessment, external and internal lightning protection, earthing interfaces, lightning-protection zones and surge-protection-device coordination." },
];

const schneiderProjectMedia: FeaturedMedia[] = [
  {
    src: "/assets/projects/schneider/power-layout.png",
    alt: "Building floor power layout from the Schneider Electric distribution training practice models",
    caption: "Building power-layout exercise showing socket circuits, dedicated equipment points and electrical-room interfaces.",
  },
  {
    src: "/assets/projects/schneider/distribution-board-sld.png",
    alt: "Distribution-board single-line diagram with protective devices and circuit loads",
    caption: "Distribution-board single-line exercise with protective devices, circuit groupings, connected loads, demand factors and diversified load.",
  },
  {
    src: "/assets/projects/schneider/lighting-layout.png",
    alt: "Coordinated lighting layout from the Schneider Electric training practice models",
    caption: "Lighting-layout exercise coordinating fixture positions, switching routes and room use across an administrative floor.",
  },
  {
    src: "/assets/projects/schneider/electrical-points-layout.png",
    alt: "Electrical points layout around generator, transformer and UPS rooms",
    caption: "Electrical-points plan coordinated around dedicated generator, transformer, ring-main-unit and uninterruptible-power-supply rooms.",
  },
  {
    src: "/assets/projects/schneider/multilevel-distribution.png",
    alt: "Multi-level building electrical distribution diagram from the Schneider training practice models",
    caption: "Multi-level distribution exercise showing how the main switchboard supplies sub-main boards and final loads across multiple building levels.",
  },
];

function SchneiderDistributionProject() {
  const methods = [
    "Building Load Estimation",
    "Power-Source Strategy",
    "Transformer Selection Concepts",
    "Generator & UPS Systems",
    "LV Protection",
    "Discrimination & Cascading",
    "LV Switchgear",
    "Panel Schedules",
    "DIALux",
    "Voltage-Drop Calculation",
    "Short-Circuit Calculation",
    "Single-Line Diagrams",
    "Earthing Systems",
    "NEC Article 110",
    "MEP Coordination",
    "MV Switchgear",
    "RMU | GIS | AIS",
    "IEC 62271-200",
    "MCCs & Motor Starting",
    "Power Quality & Harmonics",
    "Power-Factor Correction",
    "Lightning Protection",
    "Surge Protection Devices",
    "Outdoor Lighting",
  ];

  return (
    <article id="project-04" className="project-case-study schneider-project" data-project="04" aria-labelledby="project-04-title">
      <ProjectChapterHeader number="02" category="Electrical Distribution Design" date="July to August 2023" />
      <header className="project-case-header schneider-project-header">
        <div>
          <p className="project-case-context">Schneider Electric Engineering Lab | Syndicate of Egyptian Engineers</p>
          <h3 id="project-04-title">Electrical Distribution Design, Phases 1 and 2</h3>
        </div>
        <div className="project-case-summary">
          <p className="project-summary-label">Training overview</p>
          <p>
            Completed two certified 24-hour phases. Phase 1 followed the building electrical-design process from early load and source strategy through low-voltage distribution, protection, lighting, cables, single-line diagrams and earthing. Phase 2 extended the scope into medium- and low-voltage systems, coordinated design stages, motor control, power quality, outdoor lighting and lightning protection.
          </p>
          <dl>
            <div><dt>Format</dt><dd>Two certified phases | 48 training hours</dd></div>
            <div><dt>Scope</dt><dd>Building low-voltage design | Medium- and low-voltage systems | Coordination</dd></div>
          </dl>
        </div>
      </header>
      <ProjectSummary code="04" />

      <div className="project-case-visual schneider-project-visual">
        <ProjectGallery media={schneiderProjectMedia} label="Schneider electrical distribution practice models" />
      </div>

      <div className="schneider-design-workflow" aria-label="Electrical distribution design workflow">
        <div className="schneider-workflow-heading">
          <p className="project-block-label">Design workflow</p>
          <h4>From initial load strategy to coordinated construction documents.</h4>
        </div>
        <div className="schneider-workflow-grid">
          {[
            ["01", "Estimate", "Loads, building type and design basis"],
            ["02", "Supply", "Utility, transformers and backup systems"],
            ["03", "Protect", "Breakers, discrimination and cascading"],
            ["04", "Distribute", "Switchgear, zoning and panel schedules"],
            ["05", "Coordinate", "Lighting, small power and MEP interfaces"],
            ["06", "Document", "Cables, raceways, SLDs and earthing"],
          ].map(([number, title, detail]) => (
            <div key={number}><span>{number}</span><strong>{title}</strong><p>{detail}</p></div>
          ))}
        </div>
      </div>

      <div className="project-results" aria-label="Schneider Electrical Distribution training facts">
        <div><span>01</span><strong>48 hours</strong><p>Two certified training phases</p></div>
        <div><span>02</span><strong>MV and LV</strong><p>Medium- and low-voltage distribution topics covered across the two phases</p></div>
        <div><span>03</span><strong>IEC 62271-200</strong><p>International standard reviewed for metal-enclosed medium-voltage switchgear</p></div>
        <div><span>04</span><strong>0.83 to 0.95</strong><p>Power factor improved in a worked correction example</p></div>
      </div>

      <section className="schneider-session-section" aria-labelledby="schneider-session-title">
        <header>
          <p className="project-block-label">Phase 1 curriculum</p>
          <h4 id="schneider-session-title">Eight connected design sessions.</h4>
        </header>
        <div className="schneider-session-grid">
          {schneiderSessions.map((session, index) => (
            <div key={session.title}>
              <span>Session {String(index + 1).padStart(2, "0")}</span>
              <h5>{session.title}</h5>
              <p>{session.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="schneider-session-section schneider-phase-two" aria-labelledby="schneider-phase-two-title">
        <header>
          <p className="project-block-label">Phase 2 curriculum</p>
          <h4 id="schneider-phase-two-title">MV/LV systems, coordination and power quality.</h4>
        </header>
        <div className="schneider-session-grid">
          {schneiderPhaseTwoTopics.map((topic, index) => (
            <div key={topic.title}>
              <span>Focus {String(index + 1).padStart(2, "0")}</span>
              <h5>{topic.title}</h5>
              <p>{topic.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="schneider-scope-note">
        <div>
          <span>Evidence note</span>
          <p>The drawings and slides shown here are course materials that Ahmed reviewed and worked through during the certified training. They demonstrate the design topics covered and are not presented as independently issued engineering drawings.</p>
        </div>
        <div className="schneider-evidence-links">
          <a className="project-report-link" href="/reports/schneider-electrical-distribution-practice-models.pdf" target="_blank" rel="noreferrer">
            Practice Models PDF
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </a>
          <div className="schneider-certificate-links">
            <a className="project-report-link" href="/certificates/schneider-electrical-distribution-phase-1.pdf" target="_blank" rel="noreferrer">
              Phase 1 Certificate
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
            <a className="project-report-link" href="/certificates/schneider-electrical-distribution-phase-2.pdf" target="_blank" rel="noreferrer">
              Phase 2 Certificate
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          </div>
        </div>
      </div>

      <footer className="project-methods">
        <p className="project-block-label">Electrical design methods and systems</p>
        <div>{methods.map((method) => <span key={method}>{method}</span>)}</div>
      </footer>
      <ProjectEndMarker number="02" />
    </article>
  );
}

type ProjectDiscipline = "delivery" | "ai" | "power" | "design" | "battery" | "renewable" | "computational";

type TechnicalProjectData = {
  id: string;
  number: string;
  discipline: ProjectDiscipline;
  category: string;
  context: string;
  title: string;
  overview: string;
  scope: { label: string; detail: string }[];
  methods: string[];
  media?: FeaturedMedia[];
  results?: { value: string; label: string }[];
  reportLinks?: { label: string; href: string }[];
};

const technicalProjects: TechnicalProjectData[] = [
  {
    id: "07",
    number: "02",
    discipline: "battery",
    category: "Power Conversion Foundations",
    context: "University of Windsor | EV Power Conversion | Project 01",
    title: "Buck-Boost, Reference Frames & Voltage-Source Inverter Analysis",
    overview:
      "Completed analytical and simulation studies covering buck-boost conversion, Clarke and Park reference-frame transformations and the eight switching states of a three-phase voltage-source inverter.",
    scope: [
      { label: "Buck-boost conversion", detail: "Related duty ratio, input voltage and output voltage for continuous-conduction operation." },
      { label: "Reference frames", detail: "Converted three-phase quantities into stationary and rotating reference frames so voltage and current control could be analysed more easily." },
      { label: "RL load response", detail: "Examined current and voltage behaviour for a converter-fed inductive load." },
      { label: "Inverter switching", detail: "Evaluated the eight switching states of a three-phase voltage-source inverter and the output-voltage vector produced by each state." },
    ],
    methods: ["MATLAB", "Simulink", "Buck-Boost Converter", "Clarke Transform", "Park Transform", "Voltage-Source Inverter", "Switching-State Analysis"],
    media: [
      { src: "/assets/projects/ev-conversion/ev-foundations.svg", alt: "Summary of EV power conversion foundations", caption: "Summary of three connected studies: buck-boost converter voltage control, transformation of three-phase signals into rotating reference frames, and the eight switching states of a three-phase inverter." },
      { src: "/assets/projects/ev-conversion/vsi-three-phase-model.png", alt: "Three-phase voltage-source inverter model in Simulink", caption: "Three-phase voltage-source inverter model used to test how different switch combinations change the output phase voltages and currents." },
      { src: "/assets/projects/ev-conversion/vsi-pwm-generator.png", alt: "Three-phase PWM switching-signal generator in Simulink", caption: "Pulse-width-modulation subsystem producing the six gate signals that control the inverter's semiconductor switches." },
    ],
    reportLinks: [
      { label: "View Project Work", href: "/reports/ev-power-electronics-foundations-report.pdf" },
      { label: "Download VSI Simulink Model", href: "/models/ev/ev-vsi-switching-model.slx" },
    ],
  },
  {
    id: "08",
    number: "03",
    discipline: "battery",
    category: "EV Motor Control",
    context: "University of Windsor | EV Power Conversion",
    title: "Tesla Model 3 Permanent-Magnet Motor Modelling & Field-Oriented Control",
    overview:
      "Developed a simulation-based permanent-magnet synchronous motor study using a Tesla Model 3 motor as the application case. The project transformed three-phase motor quantities into a rotating reference frame so torque and magnetic flux could be controlled independently for electric-vehicle traction.",
    scope: [
      { label: "Motor model", detail: "Represented permanent-magnet motor voltage, current and torque behaviour in a rotating DQ reference frame." },
      { label: "Transformations", detail: "Applied Clarke and Park transformations to convert measured three-phase quantities into coordinates used by the controller." },
      { label: "Control structure", detail: "Used field-oriented current control to regulate motor torque and magnetic flux through separate control loops." },
      { label: "EV application", detail: "Applied the simulated control structure to a Tesla Model 3 traction-motor case." },
    ],
    methods: ["MATLAB", "Simulink", "PMSM", "DQ Modelling", "Field-Oriented Control", "Clarke Transform", "Park Transform", "Current Control", "EV Traction"],
    media: [
      { src: "/assets/projects/ev-conversion/pmsm-foc-full-model.png", alt: "Full Tesla Model 3 PMSM field-oriented control model in Simulink", caption: "Complete motor-control model connecting the speed controller, two rotating-axis current-control loops, coordinate transformations, inverter and permanent-magnet motor." },
      { src: "/assets/projects/ev-conversion/pmsm-foc-model.webp", alt: "PMSM field-oriented control model in Simulink", caption: "Field-oriented control structure that converts three-phase motor measurements into rotating coordinates, regulates torque and flux currents separately and sends commands to the inverter." },
      { src: "/assets/projects/ev-conversion/pmsm-foc-results.webp", alt: "PMSM field-oriented control simulation results", caption: "Simulation plots used to compare commanded and measured motor speed, current and torque responses and assess whether the controller followed its reference signals." },
    ],
    reportLinks: [
      { label: "View PMSM Team Report", href: "/reports/ev-pmsm-foc-team-report.pdf" },
      { label: "Download PMSM Simulink Model", href: "/models/ev/ev-pmsm-foc-model.slx" },
    ],
  },
  {
    id: "09",
    number: "04",
    discipline: "battery",
    category: "EV Charging",
    context: "University of Windsor | EV Power Conversion",
    title: "Three-Phase Constant-Current and Constant-Voltage EV Charging",
    overview:
      "Modelled a three-phase electric-vehicle charging system in MATLAB and Simulink. The controller charged the battery at constant current first, then changed to constant voltage as the battery approached its upper voltage limit.",
    scope: [
      { label: "Charging profile", detail: "Controlled the transition from constant-current charging to constant-voltage charging as battery voltage increased." },
      { label: "Grid interface", detail: "Examined the three-phase front-end conversion path used for EV charging." },
      { label: "DC regulation", detail: "Assessed converter control needed to regulate battery-side voltage and current." },
      { label: "Simulation review", detail: "Used model signals and simulated responses to evaluate battery current, voltage and charging-state transitions." },
    ],
    methods: ["MATLAB", "Simulink", "Three-Phase Charging", "CC-CV Control", "Grid Interface", "Voltage Regulation", "Current Regulation", "EV Battery Charging"],
    media: [
      { src: "/assets/projects/ev-conversion/cccv-full-model.png", alt: "Full three-phase CC-CV electric-vehicle charging model in Simulink", caption: "Complete charging model connecting the three-phase grid, converter controls, constant-current and constant-voltage logic, battery-capacity estimation and the battery model." },
      { src: "/assets/projects/ev-conversion/cccv-charging-model.webp", alt: "Three-phase CC-CV EV charging model in Simulink", caption: "Detailed control view showing how measured grid and battery signals move through the current and voltage controllers before generating inverter commands." },
    ],
    reportLinks: [
      { label: "View Parameter Script", href: "/code/ev-cccv-parameters.m" },
      { label: "Download CC-CV Simulink Model", href: "/models/ev/ev-three-phase-cccv-charging-model.slx" },
    ],
  },
  {
    id: "10",
    number: "05",
    discipline: "battery",
    category: "On-Board Charging",
    context: "University of Windsor | EV Power Conversion",
    title: "Single-Phase On-Board Charger & Active Power Decoupling",
    overview:
      "Investigated a single-phase on-board charger and an active power-decoupling circuit used to reduce the low-frequency power ripple transferred from the alternating-current grid toward the electric-vehicle battery.",
    scope: [
      { label: "Charger architecture", detail: "Reviewed the conversion and control stages between a single-phase alternating-current source and the battery." },
      { label: "Power pulsation", detail: "Examined why single-phase power creates a ripple at twice the grid frequency and how that ripple can stress the direct-current link and battery." },
      { label: "Active decoupling", detail: "Investigated active power-decoupling concepts for reducing low-frequency ripple stress." },
      { label: "Converter behaviour", detail: "Used simulation-based analysis to interpret voltage, current and control behaviour." },
    ],
    methods: ["MATLAB", "Simulink", "On-Board Charger", "Single-Phase Conversion", "Active Power Decoupling", "DC-Link Ripple", "Power Electronics"],
    media: [
      { src: "/assets/projects/ev-conversion/obc-apd-full-control.png", alt: "Full single-phase on-board charger and active power-decoupling control model in Simulink", caption: "Complete controller showing grid synchronization, voltage regulation, current regulation and the additional circuit used to absorb low-frequency power ripple." },
      { src: "/assets/projects/ev-conversion/obc-apd-control.webp", alt: "On-board charger and active power decoupling model", caption: "Single-phase charger model used to examine how active power decoupling can reduce twice-grid-frequency ripple before it reaches the battery." },
    ],
    reportLinks: [
      { label: "View OBC and APD Report", href: "/reports/ev-obc-apd-report.pdf" },
      { label: "Download OBC Simulink Model", href: "/models/ev/ev-obc-active-power-decoupling-model.slx" },
    ],
  },
  {
    id: "11",
    number: "06",
    discipline: "battery",
    category: "Isolated DC-DC Conversion",
    context: "University of Windsor | EV Power Conversion",
    title: "Dual-Active-Bridge & Single-Active-Bridge Converter Comparison",
    overview:
      "Built and compared dual-active-bridge and single-active-bridge isolated direct-current converter models. The study examined how replacing one controlled bridge with a diode rectifier changes circuit complexity, switching control and voltage and current response.",
    scope: [
      { label: "Dual-active-bridge topology", detail: "Modelled two controlled switching bridges connected through a high-frequency transformer." },
      { label: "Single-active-bridge topology", detail: "Replaced the secondary controlled bridge with a diode rectifier to compare the simpler topology." },
      { label: "Control", detail: "Examined switching signals and phase-shift-based power transfer." },
      { label: "Output response", detail: "Compared regulated voltage and converter-current waveforms in simulation." },
    ],
    methods: ["MATLAB", "Simulink", "DAB", "SAB", "Isolated DC-DC", "High-Frequency Transformer", "Phase-Shift Control", "Waveform Analysis"],
    media: [
      {
        src: "/assets/projects/ev-conversion/dab-sab-full-model.png",
        alt: "Full DAB and SAB isolated converter comparison model in Simulink",
        caption: "Complete comparison model connecting both converter power stages, their control blocks and the voltage and current measurements used for evaluation.",
      },
      {
        src: "/assets/projects/ev-conversion/dab-control-model.webp",
        alt: "Dual active bridge model with phase-shift control",
        caption: "Dual-active-bridge model showing two controlled bridges, the high-frequency transformer and the phase-shift controller used to regulate power transfer.",
      },
      {
        src: "/assets/projects/ev-conversion/dab-simulink-model.jpg",
        alt: "Dual active bridge converter model in Simulink",
        caption: "Dual-active-bridge implementation with two controlled switching bridges, a high-frequency transformer for electrical isolation and phase-shift control for power transfer.",
      },
      {
        src: "/assets/projects/ev-conversion/dab-waveforms.jpg",
        alt: "Dual active bridge voltage current and control waveforms",
        caption: "Dual-active-bridge outputs used to check voltage regulation, switching timing and current through the high-frequency transformer.",
      },
      {
        src: "/assets/projects/ev-conversion/sab-simulink-model.jpg",
        alt: "Single active bridge converter model in Simulink",
        caption: "Single-active-bridge model created by replacing the secondary controlled bridge with a diode rectifier for a direct topology comparison.",
      },
      {
        src: "/assets/projects/ev-conversion/sab-waveforms.jpg",
        alt: "Single active bridge voltage current and control waveforms",
        caption: "Single-active-bridge waveforms showing the regulated output voltage, switching pattern and converter current response.",
      },
    ],
    reportLinks: [
      { label: "View DAB and SAB Report", href: "/reports/ev-dab-sab-converter-report.pdf" },
      { label: "View Parameter Script", href: "/code/ev-dab-sab-parameters.m" },
      { label: "Download DAB and SAB Simulink Model", href: "/models/ev/ev-dab-sab-isolated-converter-model.slx" },
    ],
  },
  {
    id: "12",
    number: "07",
    discipline: "battery",
    category: "Battery Systems",
    context: "University of Windsor | Advanced Energy Storage Systems",
    title: "Battery Pack Design, Equivalent-Circuit Modelling & Drive-Cycle Studies",
    overview:
      "Completed individual MATLAB studies covering lithium-ion chemistry selection, electric-vehicle pack sizing, a two-branch resistance-capacitance equivalent-circuit cell model and pack performance under urban and highway drive cycles.",
    scope: [
      { label: "Chemistry comparison", detail: "Compared nickel manganese cobalt, nickel cobalt aluminium and lithium iron phosphate cells against application voltage, energy and performance requirements." },
      { label: "Pack sizing", detail: "Developed series-parallel arrangements for power, energy and voltage targets, including a modular 18 x 34S10P EV architecture." },
      { label: "Equivalent-circuit model", detail: "Simulated a two-branch resistance-capacitance cell model under step, square and sinusoidal current profiles and examined its frequency response." },
      { label: "Drive-cycle scaling", detail: "Scaled the cell model to a pack with 110 series groups and 72 parallel cells per group, then evaluated terminal voltage and state of charge under urban and highway driving cycles." },
    ],
    methods: ["MATLAB", "NMC", "NCA", "LFP", "Series-Parallel Sizing", "Modular Pack Architecture", "Two-RC ECM", "Rint Model", "Nyquist Analysis", "UDDS", "HWFET", "State of Charge"],
    media: [
      { src: "/assets/projects/battery-ecm/step-current-voltage.png", alt: "Battery equivalent-circuit response to a step current profile", caption: "Cell voltage response after the current changes suddenly from zero to a one-hour discharge rate. The immediate voltage drop and slower settling show the model's internal resistance and polarization behaviour." },
      { src: "/assets/projects/battery-ecm/square-current-voltage.png", alt: "Battery equivalent-circuit response to a square current profile", caption: "Cell voltage rises and falls as a repeating square-current demand is applied, showing how the equivalent-circuit model responds to repeated load changes." },
      { src: "/assets/projects/battery-ecm/sine-current-voltage.png", alt: "Battery equivalent-circuit response to a sinusoidal current profile", caption: "Cell voltage follows a smoothly varying current demand, demonstrating the model's dynamic response rather than only a steady-state value." },
      { src: "/assets/projects/battery-ecm/nyquist-2rc-ecm.png", alt: "Nyquist plot for the two-RC battery equivalent-circuit model", caption: "Frequency-response plot used to separate the cell's direct resistance from its faster and slower polarization effects." },
      { src: "/assets/projects/battery-ecm/drive-cycle-current.png", alt: "UDDS and HWFET battery-pack drive-cycle current profiles", caption: "Urban and highway drive-cycle current demands applied to the 110-series, 72-parallel battery-pack model." },
      { src: "/assets/projects/battery-ecm/udds-voltage-soc.png", alt: "UDDS pack terminal voltage and state-of-charge results", caption: "Battery-pack voltage and state of charge during the urban drive cycle, ending at 49.08% from a 50% starting state of charge." },
      { src: "/assets/projects/battery-ecm/hwfet-voltage-soc.png", alt: "HWFET pack terminal voltage and state-of-charge results", caption: "Battery-pack voltage and state of charge during the highway drive cycle, ending at 48.29% from a 50% starting state of charge." },
    ],
    results: [
      { value: "367.2 V", label: "Nominal EV pack voltage" },
      { value: "105.8 kWh", label: "Estimated pack energy" },
      { value: "110S72P", label: "110 series groups with 72 parallel cells in each group for the drive-cycle simulation" },
      { value: "48.29%", label: "Ending state of charge after the highway drive cycle, from a 50% start" },
    ],
    reportLinks: [{ label: "View ECM and Drive-Cycle Study", href: "/reports/battery-ecm-pack-study.pdf" }],
  },
  {
    id: "13",
    number: "03",
    discipline: "power",
    category: "Power-System Economics",
    context: "AASTMT | Generation Economics & Operation",
    title: "Constrained Generation Economics & Dispatch",
    overview:
      "Applied incremental-cost and operating-limit logic to allocate a 975 MW system demand across three generating units. The broader coursework also covered load curves, tariffs, plant costing, transmission losses and penalty factors.",
    scope: [
      { label: "Cost functions", detail: "Used quadratic fuel-cost models to compare the incremental cost of three generating units." },
      { label: "Unit limits", detail: "Applied minimum and maximum output constraints while preserving the power-balance requirement." },
      { label: "Dispatch decision", detail: "Set Unit 1 at its 450 MW upper limit, then economically allocated the remaining demand." },
      { label: "System context", detail: "Connected the worked example to tariffs, plant economics, losses and penalty-factor studies." },
    ],
    methods: ["Economic Dispatch", "Incremental Cost", "Generation Limits", "Power Balance", "Tariff Analysis", "Transmission Losses", "Penalty Factors"],
    media: [{ src: "/assets/projects/economics/economic-dispatch.svg", alt: "Economic dispatch allocation for a 975 megawatt demand", caption: "A 975 MW demand allocated across three generators while respecting each unit's output limits. The final allocation equalizes the cost of producing the next unit of energy at $9.40/MWh for the generators that are not constrained." }],
    results: [
      { value: "975 MW", label: "Total system demand" },
      { value: "450 MW", label: "Unit 1 dispatch" },
      { value: "325 + 200 MW", label: "Units 2 and 3 dispatch" },
      { value: "$9.40/MWh", label: "Common incremental generation cost after dispatching all three units" },
    ],
  },
  {
    id: "14",
    number: "04",
    discipline: "design",
    category: "Electrical Utilization",
    context: "AASTMT | Utilization of Electrical Energy",
    title: "Distribution, Lighting, Traction & Industrial Heating",
    overview:
      "Completed engineering calculations across lighting, building distribution, electric traction and industrial heating. Selected results are redrawn as clear diagrams so the assumptions, units and engineering meaning can be reviewed quickly.",
    scope: [
      { label: "Lighting", detail: "Applied luminous-intensity and flux relationships to practical illumination calculations." },
      { label: "Distribution", detail: "Worked through residential circuits, feeders, breakers and distribution-board selection." },
      { label: "Traction", detail: "Evaluated speed-time behaviour and specific energy consumption for electric traction." },
      { label: "Heating", detail: "Compared resistance connections and completed industrial furnace power and time calculations." },
    ],
    methods: ["Illumination", "Luminous Flux", "Distribution Boards", "Feeder Design", "Electric Traction", "Specific Energy", "Resistance Heating", "Arc Furnace"],
    media: [{ src: "/assets/projects/utilization/utilization-summary.svg", alt: "Summary of lighting, traction and industrial heating results", caption: "Three calculation results shown in context: light output from a source with 25 candela mean intensity, peak speed in an electric-traction example and the 16-fold heating-power increase when identical resistors are reconnected from series to parallel." }],
    results: [
      { value: "314 lm", label: "Calculated luminous flux from a source with 25 candela mean spherical intensity" },
      { value: "48.22 km/h", label: "Calculated peak traction speed" },
      { value: "38.24 Wh/t-km", label: "Specific traction energy" },
      { value: "1 to 16 kW", label: "Heating power increase when the same resistors change from series to parallel connection" },
    ],
  },
  {
    id: "05",
    number: "03",
    discipline: "design",
    category: "Motor Control & Panel Design",
    context: "AutoCAD Electrical 2026 | Training Project | May 2026",
    title: "AutoCAD Electrical MCC Schematic & Panel Layout",
    overview:
      "Developed a three-phase motor-control-centre schematic and associated panel layout in AutoCAD Electrical, coordinating busbars, motor starters, contactors, terminal blocks and motor loads across the drawing set.",
    scope: [
      { label: "MCC schematic", detail: "Documented 14 motor feeders connected to the 1L1, 1L2 and 1L3 three-phase busbars." },
      { label: "Motor loads", detail: "Identified pumps and agitators with ratings from 0.2 kW to 3.7 kW." },
      { label: "Panel arrangement", detail: "Positioned DIN rails, wire duct, terminal blocks, PLC hardware, a power supply and a control relay." },
      { label: "Drawing coordination", detail: "Used consistent device tags, connection references and component callouts across the provided drawings." },
    ],
    methods: ["AutoCAD Electrical", "Motor Control Centre", "Three-Phase Distribution", "Motor Starters", "Contactors", "Terminal Blocks", "DIN Rail Layout", "Wire Duct", "Panel Layout"],
    media: [
      {
        src: "/assets/projects/autocad-electrical/mcc-schematic.png",
        alt: "AutoCAD Electrical three-phase motor control centre schematic with 14 motor feeders",
        caption: "Three-phase motor-control-centre schematic showing the three supply busbars, 14 starter and contactor branches, terminal blocks and the connected motor loads.",
      },
      {
        src: "/assets/projects/autocad-electrical/panel-layout.png",
        alt: "AutoCAD Electrical panel component layout with DIN rails, PLC hardware and terminal blocks",
        caption: "Panel component arrangement showing DIN rails, PLC hardware, power supply, terminal blocks, control relay and wiring duct locations.",
      },
      {
        src: "/assets/projects/autocad-electrical/course-certificate.png",
        alt: "AutoCAD Electrical 2026 course completion document for Ahmed Elmetwally",
        caption: "Course certificate for AutoCAD Electrical 2026: Tutorials, Exercises, and Projects, completed May 29, 2026.",
      },
    ],
    results: [
      { value: "14", label: "Motor feeders documented" },
      { value: "3-phase", label: "Power distributed through the L1, L2 and L3 busbars" },
      { value: "0.2 to 3.7 kW", label: "Motor load range shown" },
    ],
    reportLinks: [
      { label: "View Project PDF", href: "/reports/autocad-electrical-mcc-panel-layout.pdf" },
      { label: "View Course Certificate", href: "/certificates/autocad-electrical-2026.pdf" },
    ],
  },
  {
    id: "02",
    number: "02",
    discipline: "power",
    category: "Power-System Protection",
    context: "AASTMT | Undergraduate Protection Projects",
    title: "ETAP Relay Coordination & Protection Studies",
    overview:
      "Completed a set of protection studies covering load flow, fault levels, relay coordination and equipment protection. The work connected calculated fault duty with practical protection settings and coordination logic.",
    scope: [
      { label: "Overcurrent coordination", detail: "Coordinated six relay positions using approximately 0.4 s grading intervals." },
      { label: "Fault studies", detail: "Used ETAP load-flow and short-circuit results as inputs to protection decisions." },
      { label: "Instrument transformers", detail: "Completed current-transformer selection and error calculations." },
      { label: "Protection functions", detail: "Studied distance, generator differential and transformer differential protection." },
    ],
    methods: ["ETAP", "Load Flow", "Short-Circuit Analysis", "Overcurrent Protection", "Relay Coordination", "CT Selection", "Distance Protection", "Generator Differential", "Transformer Differential"],
    media: [
      {
        src: "/assets/projects/protection/etap-one-line.png",
        alt: "ETAP one-line diagram for relay coordination and power-system protection studies",
        caption: "ETAP one-line model used to calculate normal power flow and fault current at each protection location before selecting relay settings.",
      },
      {
        src: "/assets/projects/protection/relay-calculations.png",
        alt: "Overcurrent relay grading calculations from the protection report",
        caption: "Worked calculations used fault current and current-transformer ratios to select pickup settings and time delays for each relay position.",
      },
      {
        src: "/assets/projects/protection/relay-coordination.png",
        alt: "Relay coordination curves and calculated protection settings",
        caption: "Final relay sequence showing approximately 0.4 seconds between upstream and downstream operating times so the relay closest to a fault can trip first.",
      },
    ],
    reportLinks: [
      { label: "View Protection Report", href: "/reports/etap-relay-coordination-report.pdf" },
    ],
  },
  {
    id: "15",
    number: "01",
    discipline: "computational",
    category: "MATLAB Image Processing",
    context: "University of Windsor | Individual Coursework",
    title: "Image Analysis, Detection & Geometric Processing",
    overview:
      "A collection of individual MATLAB projects covering enhancement, feature detection, geometric processing and quantitative image-quality evaluation. Each exercise linked algorithm selection to visual and numerical results.",
    scope: [
      { label: "Edges and features", detail: "Compared Sobel, Prewitt, Laplacian of Gaussian and Canny methods for detecting object boundaries." },
      { label: "Noise and quality", detail: "Added controlled Gaussian noise and compared results using root-mean-square error, peak signal-to-noise ratio and structural-similarity measurements." },
      { label: "Shape detection", detail: "Used Hough line and circle detection, ROI filtering, morphology and segmentation." },
      { label: "Geometry", detail: "Implemented 3D-to-2D perspective and weak-perspective projection plus geometric transformations." },
    ],
    methods: ["MATLAB", "Histogram Equalization", "DFT Filtering", "Sobel", "Prewitt", "LoG", "Canny", "Hough Transform", "Morphology", "Segmentation", "Template Matching", "RMSE", "PSNR", "SSIM"],
    media: [
      {
        src: "/assets/projects/image-processing/rmse-comparison.png",
        alt: "RMSE comparison of edge detection methods under Gaussian noise",
        caption: "Root-mean-square error comparison showing how Sobel, Prewitt, Laplacian of Gaussian and Canny edge-detection results changed as image noise increased.",
      },
      {
        src: "/assets/projects/image-processing/log-result.png",
        alt: "Laplacian of Gaussian edge detection result in MATLAB",
        caption: "Laplacian of Gaussian result detecting fine texture as well as object boundaries, which explains its greater sensitivity to image noise in the quantitative comparison.",
      },
      {
        src: "/assets/projects/image-processing/canny-result.png",
        alt: "Canny edge detection result in MATLAB",
        caption: "Canny result preserving more continuous object boundaries while suppressing more background noise under the tested image conditions.",
      },
      {
        src: "/assets/projects/image-processing/hough-lines-original.png",
        alt: "Hough line detection overlaid on a road image",
        caption: "Detected road boundaries overlaid on the original image after edge extraction and Hough line selection.",
      },
      {
        src: "/assets/projects/image-processing/hough-lines.png",
        alt: "Hough line detection comparison on edge and original images",
        caption: "Line candidates and selected peaks compared on the edge map and the original road scene.",
      },
      {
        src: "/assets/projects/image-processing/hough-circles.png",
        alt: "Hough circle detection results on a button image",
        caption: "Circle detections after accumulator analysis and radius selection, with accepted centres marked in red and green.",
      },
    ],
    reportLinks: [
      { label: "View Edge Detection Report", href: "/reports/image-processing-edge-detection-report.pdf" },
      { label: "View Hough Transform Report", href: "/reports/image-processing-hough-transform-report.pdf" },
    ],
  },
];

function TechnicalProjectCard({ project }: { project: TechnicalProjectData }) {
  return (
    <article id={`project-${project.id}`} className={`technical-project-card ${project.media ? "has-evidence" : ""}`} aria-labelledby={`technical-project-${project.id}`}>
      <div className="technical-project-topline">
        <span>Project {project.number}</span>
        <span>{project.category}</span>
      </div>
      <div className="technical-project-copy">
        <p className="technical-project-context">{project.context}</p>
        <h3 id={`technical-project-${project.id}`}>{project.title}</h3>
        <ProjectSummary code={project.id} />
        <details className="case-background">
          <summary>Project background</summary>
          <p className="technical-project-overview">{project.overview}</p>
        </details>
      </div>
      <div className="technical-project-board" aria-label={`${project.title} technical scope`}>
        {project.scope.map((item, index) => (
          <div key={item.label}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h4>{item.label}</h4>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
      {project.media ? (
        <div className="technical-project-evidence">
          <ProjectGallery media={project.media} label={`${project.title} project evidence`} />
        </div>
      ) : null}
      {project.results ? (
        <div className={`technical-project-results technical-project-results-${project.results.length}`} aria-label={`${project.title} selected results`}>
          {project.results.map((result, index) => (
            <div key={result.label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{result.value}</strong><p>{result.label}</p></div>
          ))}
        </div>
      ) : null}
      {project.reportLinks ? (
        <div className="technical-project-report-links">
          {project.reportLinks.map((link) => (
            <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>
              {link.label}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          ))}
        </div>
      ) : null}
      <div className="technical-project-methods">
        {project.methods.map((method) => <span key={method}>{method}</span>)}
      </div>
    </article>
  );
}

type AdditionalProjectData = {
  number: string;
  discipline: ProjectDiscipline;
  title: string;
  category: string;
  detail: string;
  tools: string;
  media?: FeaturedMedia[];
  reportHref?: string;
  reportLabel?: string;
  reportLinks?: { label: string; href: string }[];
};

const additionalProjects: AdditionalProjectData[] = [
  {
    number: "01",
    discipline: "renewable",
    title: "Wind-Turbine Design & Testing",
    category: "Renewable Energy",
    detail: "Designed and simulated a horizontal-axis wind-turbine rotor in QBlade using the NACA 4412 airfoil. The work compared lift and drag, predicted turbine power across wind speeds and supported physical turbine testing with coefficient-of-power and energy calculations.",
    tools: "QBlade | NACA 4412 Airfoil | Coefficient-of-Power Analysis",
    media: [
      { src: "/assets/projects/wind/naca-4412-airfoil.png", alt: "NACA 4412 airfoil analysis in QBlade", caption: "NACA 4412 airfoil model and pressure distribution used as the aerodynamic basis for the blade design." },
      { src: "/assets/projects/wind/glide-ratio.png", alt: "QBlade glide ratio curve", caption: "Lift-to-drag ratio across blade angle of attack, used to identify the region where the airfoil produces useful lift with comparatively low aerodynamic resistance." },
      { src: "/assets/projects/wind/lift-coefficient.png", alt: "QBlade lift coefficient curve", caption: "Lift coefficient across the tested angles of attack, used with the drag result to support blade operating-angle decisions." },
      { src: "/assets/projects/wind/drag-coefficient.png", alt: "QBlade drag coefficient curve", caption: "Drag coefficient across the tested angles of attack, showing the aerodynamic resistance that reduces rotor efficiency." },
      { src: "/assets/projects/wind/power-curve.png", alt: "QBlade wind turbine power curve", caption: "Predicted electrical output across wind speed, used to show the turbine's operating range and expected change in generation." },
      { src: "/assets/projects/wind/qblade-turbine.png", alt: "Three-dimensional QBlade wind turbine simulation", caption: "Three-dimensional rotor model used to review blade geometry, rotor diameter and the turbine configuration used for simulation." },
    ],
    reportHref: "/reports/qblade-wind-turbine-report.pdf",
    reportLabel: "View QBlade Report",
  },
  { number: "02", discipline: "renewable" as ProjectDiscipline, title: "12 V PV Battery-Charging System", category: "Photovoltaics", media: [{"src": "/assets/diagrams/solar.svg", "alt": "Solar module, 12 V battery and motor in energy-flow order.", "caption": "Concept diagram of the tested energy path. The battery stores solar energy for the motor."}], detail: "Built and tested a small photovoltaic system that used a solar module to charge a 12 V battery, then powered a direct-current motor from the stored energy.", tools: "Photovoltaic Module | 12 V Battery Charging | Direct-Current Motor" },
  { number: "08", discipline: "battery" as ProjectDiscipline, title: "Power Electronics & DC-DC Converters", category: "Power Conversion", media: [{"src": "/assets/diagrams/conversion.svg", "alt": "Buck reduces voltage, boost raises it, and buck-boost and Ćuk can do either.", "caption": "Concept comparison of voltage magnitudes. The bars show operating modes without implying measured conversion ratios."}], detail: "Studied how buck, boost, buck-boost and Cuk converters raise or lower direct-current voltage. The work also covered circuit and printed-circuit-board layouts, a MOSFET inverter, thyristor switching and resonant converter behaviour.", tools: "Proteus | Simulink | Printed-Circuit-Board Layout" },
  { number: "02", discipline: "computational" as ProjectDiscipline, title: "PIC Digital Stopwatch", category: "Programmable Devices", media: [{"src": "/assets/diagrams/timer.svg", "alt": "Stopwatch timing logic runs on a PIC16F877A and drives a display.", "caption": "Functional diagram. The display value is illustrative. The circuit was simulated in Proteus before assembly."}], detail: "Programmed a stopwatch in C for a PIC16F877A microcontroller, verified the timing and display circuit in Proteus and assembled a working physical prototype.", tools: "PIC16F877A Microcontroller | mikroC | Proteus" },
  { number: "09", discipline: "battery" as ProjectDiscipline, title: "Bidirectional Electrical Drives", category: "Electrical Drives", media: [{"src": "/assets/diagrams/drives.svg", "alt": "Motoring sends power to the motor. Regenerative braking reverses power flow.", "caption": "Energy-flow concept for a bidirectional drive. The upper arrows show motoring and the lower arrows show regeneration."}], detail: "Analysed converter arrangements that allow an electric drive to move power in both directions, including regenerative operation that returns braking energy to the electrical source.", tools: "Regenerative Operation | Dual Converters | Bidirectional DC-DC Conversion" },
  {
    number: "03",
    discipline: "renewable" as ProjectDiscipline,
    title: "Sustainable Building & Circular-Economy Studies",
    category: "Sustainability",
    detail: "Compared building orientations and construction materials using physical models, thermal-camera measurements, solar-radiation data and heat-transfer calculations. The study used thermal transmittance, or U-value, to compare how well each configuration limited heat gain, then connected the design work to material-flow and circular-economy analysis.",
    tools: "Thermal Imaging | Heat Transfer | Thermal Transmittance | Material-Flow Analysis",
    media: [
      { src: "/assets/projects/sustainable-building/thermal-model-01.jpg", alt: "Thermal image of a physical building model during orientation testing", caption: "Thermal-camera image showing warmer and cooler surfaces on a physical building model. These measured temperature differences were used to compare heat gain between model orientations." },
      { src: "/assets/projects/sustainable-building/thermal-model-02.jpg", alt: "Thermal image comparing surface temperatures on a building model", caption: "Surface-temperature distribution on a tested model, with the colour scale used to locate the areas receiving and retaining more heat." },
      { src: "/assets/projects/sustainable-building/thermal-model-04.jpg", alt: "Thermal measurement of a second building-model configuration", caption: "A second building configuration measured under the same study approach so orientation and material changes could be compared consistently." },
      { src: "/assets/projects/sustainable-building/thermal-model-05.jpg", alt: "Infrared image showing heat distribution across a physical building model", caption: "Infrared view used with solar-radiation and heat-transfer calculations to compare the measured surface pattern with the predicted heat gain." },
      { src: "/assets/projects/sustainable-building/thermal-model-06.jpg", alt: "Thermal-camera result for the sustainable-building study", caption: "Thermal result showing the final model configuration and its measured hot and cool regions for the comparative building study." },
    ],
    reportHref: "/reports/sustainable-building-heat-transfer.pdf",
    reportLabel: "View Heat-Transfer Report",
  },
  {
    number: "05",
    discipline: "design",
    title: "AutoCAD Building Lighting & Power Design",
    category: "Building Electrical Design",
    detail: "Produced coordinated residential floor drawings for lighting and power systems, including luminaires, switching, receptacles, circuit routing and distribution-board locations.",
    tools: "AutoCAD | Lighting Plan | Power Plan | Distribution Boards",
    media: [
      { src: "/assets/projects/autocad-building/lighting-plan.png", alt: "Residential building lighting layout produced in AutoCAD", caption: "Residential floor lighting plan showing luminaires, switching points and circuit routing." },
      { src: "/assets/projects/autocad-building/power-plan.png", alt: "Residential building power layout produced in AutoCAD", caption: "Residential power plan showing receptacles, connected points and distribution-board locations." },
    ],
    reportHref: "/reports/autocad-building-lighting-power-project.pdf",
    reportLabel: "View Drawing Set",
  },
  {
    number: "03",
    discipline: "computational" as ProjectDiscipline,
    title: "UAV Cloud Seeding & Wildfire Prevention",
    category: "Technical Communications",
    media: [{"src": "/assets/diagrams/uav.svg", "alt": "Two proposed activities, environmental monitoring and cloud seeding.", "caption": "Proposal illustration for Fort McMurray. The white paper explored both uses without claiming a field trial."}], detail: "Co-developed a proposal and white paper assessing whether unmanned aerial vehicles could support cloud seeding and automated environmental monitoring as part of a proactive wildfire-risk strategy for Fort McMurray.",
    tools: "Technical Proposal | Research Synthesis | Sustainability | Risk Assessment",
    reportLinks: [
      { label: "View Team Proposal", href: "/reports/uav-cloud-seeding-project-proposal.pdf" },
      { label: "View White Paper", href: "/reports/uav-cloud-seeding-white-paper.pdf" },
    ],
  },
  {
    number: "04",
    discipline: "computational" as ProjectDiscipline,
    title: "MATLAB Logic & Dynamic-System Studies",
    category: "Computational Methods",
    media: [{"src": "/assets/diagrams/board.svg", "alt": "A highlighted coin illustrates a single change on an eight-by-eight board.", "caption": "Illustrative board for the MATLAB exercise. The changed coin and the hidden square need not occupy the same location."}], detail: "Implemented an 8 x 8 chessboard logic method in MATLAB where changing one coin encodes a hidden square and a second player can recover that location from the board state. The code uses parity checks, six-bit binary states and exclusive-OR logic. Related coursework covered optimization, Fourier analysis, proportional-integral-derivative control and dynamic-system modelling.",
    tools: "MATLAB | Exclusive-OR Logic | PID Control | Fourier Analysis",
    reportLinks: [{ label: "View Chessboard MATLAB Code", href: "/code/matlab-chessboard-logic.m" }],
  },
  { number: "05", discipline: "computational" as ProjectDiscipline, title: "Wireless Robotic Arm", category: "Embedded Systems", media: [{"src": "/assets/diagrams/arm.svg", "alt": "Joystick input crosses a Bluetooth link and controls servo positions.", "caption": "Concept diagram of the control chain. Joint positions respond to the pulse widths generated by the Arduino."}], detail: "Developed a 3D-printed robotic arm controlled wirelessly through Bluetooth. Joystick inputs were translated into pulse-width-modulated servo commands to position the arm joints.", tools: "Arduino C++ | Bluetooth | Pulse-Width Modulation" },
];

const projectDisciplines: {
  id: ProjectDiscipline;
  number: string;
  title: string;
  shortTitle: string;
  count: string;
  description: string;
}[] = [
  {
    id: "delivery",
    number: "01",
    title: "Project Delivery & Controls",
    shortTitle: "Project Delivery",
    count: "2 projects",
    description: "Electrical project planning, scheduling, cost control, procurement, risk and recovery analysis.",
  },
  {
    id: "ai",
    number: "02",
    title: "AI, Data & Technical Operations",
    shortTitle: "AI & Data",
    count: "1 project",
    description: "Service requests, specialist referrals and human review of AI recommendations.",
  },
  {
    id: "power",
    number: "03",
    title: "Power Systems & Protection",
    shortTitle: "Power Systems",
    count: "5 projects",
    description: "Network analysis, fault studies, protection coordination and power-system economics.",
  },
  {
    id: "design",
    number: "04",
    title: "Electrical Design & BIM",
    shortTitle: "Electrical Design",
    count: "6 projects",
    description: "Building distribution, BIM coordination, motor-control documentation and construction drawings.",
  },
  {
    id: "battery",
    number: "05",
    title: "Batteries, EVs & Power Conversion",
    shortTitle: "Batteries & EVs",
    count: "12 projects",
    description: "Battery systems, state estimation, EV charging, motor control and converter studies.",
  },
  {
    id: "renewable",
    number: "06",
    title: "Renewable Energy & Sustainability",
    shortTitle: "Renewable Energy",
    count: "3 projects",
    description: "Wind, photovoltaic systems, sustainable buildings and circular-economy analysis.",
  },
  {
    id: "computational",
    number: "07",
    title: "Computational & Embedded Systems",
    shortTitle: "Computational Systems",
    count: "5 projects",
    description: "MATLAB image analysis, computational modelling, embedded control and technical communication.",
  },
];

const projectDirectory: Record<ProjectDiscipline, { title: string; href: string; type: string }[]> = {
  delivery: [
    { title: "Data-Centre Electrical Project Delivery & Controls", href: "#project-data-center-delivery", type: "Primary case study" },
    { title: "The cost of earlier UPS delivery", href: "/studies/p07-ups-delivery-economics/index.html", type: "Recent study · PDF brief" },
  ],
  ai: [
    { title: "AI-Assisted Telecom Service Recovery", href: "#project-ai-telecom-recovery", type: "Primary case study" },
  ],
  power: [
    { title: "Modified IEEE 14-Bus Power-System Analysis", href: "#project-01", type: "Primary case study" },
    { title: "ETAP Relay Coordination & Protection Studies", href: "#project-02", type: "Focused case study" },
    { title: "Constrained Generation Economics & Dispatch", href: "#project-13", type: "Focused case study" },
    { title: "Data centre power during maintenance", href: "/studies/p01-data-centre-critical-power/index.html", type: "Recent study · PDF brief" },
    { title: "Electricity cost and flexible-load recovery", href: "/studies/p04-flexible-electricity-demand/index.html", type: "Recent study · PDF brief" },
  ],
  design: [
    { title: "Revit MEP Electrical Parking Design", href: "#project-03", type: "Primary case study" },
    { title: "Electrical Distribution Design, Phases 1 and 2", href: "#project-04", type: "Primary case study" },
    { title: "AutoCAD Electrical MCC Schematic & Panel Layout", href: "#project-05", type: "Focused case study" },
    { title: "Distribution, Lighting, Traction & Industrial Heating", href: "#project-14", type: "Focused case study" },
    { title: "AutoCAD Building Lighting & Power Design", href: "#project-autocad-building-lighting-power-design", type: "Related technical work" },
    { title: "Office electrical design and coordination", href: "/studies/p00-office-electrical-design/index.html", type: "Recent study · PDF brief" },
  ],
  battery: [
    { title: "60 V Battery Swapping Station for Electric Scooters", href: "#project-06", type: "Primary case study" },
    { title: "Buck-Boost, Reference Frames & Voltage-Source Inverter Analysis", href: "#project-07", type: "Focused case study" },
    { title: "Tesla Model 3 Permanent-Magnet Motor Modelling & Field-Oriented Control", href: "#project-08", type: "Focused case study" },
    { title: "Three-Phase Constant-Current and Constant-Voltage EV Charging", href: "#project-09", type: "Focused case study" },
    { title: "Single-Phase On-Board Charger & Active Power Decoupling", href: "#project-10", type: "Focused case study" },
    { title: "Dual-Active-Bridge & Single-Active-Bridge Converter Comparison", href: "#project-11", type: "Focused case study" },
    { title: "Battery Pack Design, ECM & Drive-Cycle Studies", href: "#project-12", type: "Focused case study" },
    { title: "Power Electronics & DC-DC Converters", href: "#project-power-electronics-dc-dc-converters", type: "Related technical work" },
    { title: "Bidirectional Electrical Drives", href: "#project-bidirectional-electrical-drives", type: "Related technical work" },
    { title: "Overnight charging for an Ontario depot", href: "/studies/p03-ev-depot-charging/index.html", type: "Recent study · PDF brief" },
    { title: "Battery degradation and capacity forecasts", href: "/studies/p5a-battery-capacity-forecasts/index.html", type: "Recent study · PDF brief" },
    { title: "5 V, 2 A buck converter and thermal margins", href: "/studies/p5b-dc-buck-converter/index.html", type: "Recent study · PDF brief" },
  ],
  renewable: [
    { title: "Wind-Turbine Design & Testing", href: "#project-wind-turbine-design-testing", type: "Documented project" },
    { title: "12 V PV Battery-Charging System", href: "#project-12-v-pv-battery-charging-system", type: "Related technical work" },
    { title: "Sustainable Building & Circular-Economy Studies", href: "#project-sustainable-building-circular-economy-studies", type: "Documented project" },
  ],
  computational: [
    { title: "Image Analysis, Detection & Geometric Processing", href: "#project-15", type: "Focused case study" },
    { title: "PIC Digital Stopwatch", href: "#project-pic-digital-stopwatch", type: "Related technical work" },
    { title: "UAV Cloud Seeding & Wildfire Prevention", href: "#project-uav-cloud-seeding-wildfire-prevention", type: "Documented project" },
    { title: "MATLAB Logic & Dynamic-System Studies", href: "#project-matlab-logic-dynamic-system-studies", type: "Code-backed project" },
    { title: "Wireless Robotic Arm", href: "#project-wireless-robotic-arm", type: "Related technical work" },
  ],
};

function projectSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const subjectTerms: Record<string, string> = {
  "#project-data-center-delivery": "switchgear schedule recovery ProjectLibre data centre delivery controls",
  "#project-ai-telecom-recovery": "topic accuracy referral routing classification AI data technical operations",
  "#project-01": "power systems load flow short circuit fault voltage stability contingency N-1 transfer capability",
  "#project-02": "fault curves relay protection",
  "#project-03": "conduit parking garage BIM",
  "#project-04": "distribution feeders phases",
  "#project-05": "motor control center drafting",
  "#project-06": "electric vehicle battery swap prototype",
  "#project-07": "DC DC inverter power conversion boost",
  "#project-08": "PMSM FOC electric vehicle motor drives control",
  "#project-09": "CC CV electric vehicle charger",
  "#project-10": "EV onboard charger OBC",
  "#project-11": "DAB SAB DC DC power converter",
  "#project-12": "equivalent circuit model EV battery pack drive cycle",
  "#project-13": "power systems generation economic dispatch optimisation optimization",
  "#project-14": "industrial lighting heating traction",
  "#project-15": "computer vision image processing",
  "#project-autocad-building-lighting-power-design": "lighting layout electrical drafting",
  "#project-power-electronics-dc-dc-converters": "power electronics DC DC converters",
  "#project-bidirectional-electrical-drives": "motor drive",
  "#project-wind-turbine-design-testing": "wind renewable energy generation testing",
  "#project-12-v-pv-battery-charging-system": "renewable energy photovoltaic solar PV battery",
  "#project-sustainable-building-circular-economy-studies": "renewable energy sustainability building materials",
  "#project-pic-digital-stopwatch": "PIC microcontroller timer",
  "#project-uav-cloud-seeding-wildfire-prevention": "drone wildfire",
  "#project-matlab-logic-dynamic-system-studies": "logic dynamic systems modelling",
  "#project-wireless-robotic-arm": "robotics wireless control",
};

const recentOrder = [
  "/studies/p01-data-centre-critical-power/index.html",
  "/studies/p00-office-electrical-design/index.html",
  "/studies/p03-ev-depot-charging/index.html",
  "#project-data-center-delivery",
  "/studies/p04-flexible-electricity-demand/index.html",
  "/studies/p5a-battery-capacity-forecasts/index.html",
  "/studies/p5b-dc-buck-converter/index.html",
  "#project-ai-telecom-recovery",
  "/studies/p07-ups-delivery-economics/index.html",
];

const directoryItems = projectDisciplines.flatMap((discipline) =>
  projectDirectory[discipline.id].map((project) => {
    const code = project.href.startsWith("#") ? project.href.slice(9) : project.href.split("/")[2].split("-")[0];
    const entry = portfolioSearchItems.find((item) => item.href === project.href);
    const rank = recentOrder.indexOf(project.href);
    const extra = project.href.includes("/p01-") ? "UPS rack voltage bypass critical power systems data center"
      : project.href.includes("/p00-") ? "electrical design lighting branch circuits voltage drop"
      : project.href.includes("/p03-") ? "electric vehicle fleet charging grid battery storage"
      : project.href.includes("/p04-") ? "demand response tariff energy Ontario"
      : project.href.includes("/p5a-") ? "NASA battery capacity degradation forecast"
      : project.href.includes("/p5b-") ? "PCB KiCad DC DC converter thermal LM2596"
      : project.href.includes("/p07-") ? "investment risk NPV UPS data center" : "";
    return {
      ...project, discipline, rank, category: discipline.title,
      summary: entry?.summary ?? caseSummaries[code][2],
      keywords: [...(entry?.keywords ?? []), entry?.title ?? "", entry?.category ?? "",
        subjectTerms[project.href] ?? "", extra, project.type, ...caseSummaries[code]],
    };
  })
).sort((a,b) => (a.rank < 0 ? 99 : a.rank) - (b.rank < 0 ? 99 : b.rank));

const careerIndex: PortfolioSearchItem[] = [
  { title: "Kiewit · Ganotec", category: "Experience", summary: "Field/Office Coordinator", keywords: ["industrial construction field office coordination work planning"], href: "#role-ganotec" },
  {
    "title": "PowerCo Canada",
    "category": "Experience",
    "summary": "Energy markets and procurement",
    "keywords": [
      "Excel Power Query battery materials electricity pricing IESO Hydro One St. Thomas Ontario Copilot"
    ],
    "href": "#role-powerco"
  },
  {
    "title": "Telecom Egypt",
    "category": "Experience",
    "summary": "Supplier quality and equipment recovery",
    "keywords": [
      "vendor management Giza recycling 103000 devices"
    ],
    "href": "#role-telecom"
  },
  {
    "title": "Khalda Petroleum",
    "category": "Experience",
    "summary": "Electrical maintenance internship",
    "keywords": [
      "Apache transformers drives medium voltage ESP Egypt"
    ],
    "href": "#role-khalda"
  },
  {
    "title": "Smart Solar",
    "category": "Experience",
    "summary": "Solar installation internship",
    "keywords": [
      "Cairo PV 500 kW rooftop solar commissioning"
    ],
    "href": "#role-solar"
  },
  {
    "title": "Additional experience",
    "category": "Experience",
    "summary": "Commercial work and technical training",
    "keywords": [
      "Businex marketing media buyer advertising ROI EUROP Italy"
    ],
    "href": "#role-additional"
  }
];

const fullSearchIndex = [
  ...careerIndex,
  ...directoryItems,
  ...portfolioSearchItems.filter((item) => !directoryItems.some((p) => p.href === item.href)),
];

function searchText(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").replace(/\bcentres?\b/g, "center")
    .replace(/\bbatteries\b/g, "battery").replace(/\bev(s)?\b/g, "electric vehicle")
    .replace(/\bdc dc\b/g, "dcdc").trim();
}

function matchesSearch(item: PortfolioSearchItem, query: string) {
  const category = searchText(item.category);
  const text = searchText([item.title, item.summary === item.category || item.summary.endsWith(" · " + item.category) ? "" : item.summary, ...item.keywords].join(" "));
  if (category === searchText(query)) return true;
  const terms = searchText(query).split(" ");
  if (!terms[0]) return false;
  return terms.every((term) =>
    term.length <= 2 ? (" " + text + " ").includes(" " + term + " ") : text.includes(term)
  );
}

function ProjectDisciplineNav() {
  useEffect(() => {
    const finder = document.getElementById("project-directory");
    if (!finder) return;
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("browsing-directory", entry.isIntersecting);
    });
    observer.observe(finder);
    return () => {
      observer.disconnect();
      document.body.classList.remove("browsing-directory");
    };
  }, []);
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [alphabetic, setAlphabetic] = useState(false);
  const candidates = directoryItems.filter((item) =>
    (!recent || item.rank >= 0) && (!query.trim() || matchesSearch(item, query))
  );
  const results = candidates.filter((item) => group === "all" || item.discipline.id === group);
  if (alphabetic) results.sort((a,b) => a.title.localeCompare(b.title,"en"));
  const selected = projectDisciplines.find((d) => d.id === group);
  const groups = [{id:"all", title:"All disciplines", count:candidates.length},
    ...projectDisciplines.map((d) => ({id:d.id,title:d.title,count:candidates.filter((p)=>p.discipline.id===d.id).length}))];
  const choose = (value:string) => { setGroup(value); setExpanded(false); };
  const reset = () => { choose("all"); setQuery(""); setRecent(false); setAlphabetic(false); };
  const shown = expanded || selected || query.trim() || recent || alphabetic ? results : results.slice(0,6);

  return (
    <nav id="project-directory" className="finder" aria-label="Engineering project directory">
      <div className="finder-disciplines">
        <h3>Discipline</h3>
        {groups.map((d) => (
          <button key={d.id} type="button" aria-pressed={group===d.id} onClick={()=>choose(d.id)}>
            {d.title}<span>{d.count}</span>
          </button>
        ))}
      </div>
      <div className="finder-body">
        <label className="finder-search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <input type="search" value={query} aria-label="Search projects" placeholder="Search projects or skills"
            onChange={(event)=>{setQuery(event.target.value);setExpanded(false);}} />
        </label>
        <select aria-label="Project discipline" className="finder-mobile" value={group} onChange={(event)=>choose(event.target.value)}>
          {groups.map((d)=><option key={d.id} value={d.id}>{d.title} ({d.count})</option>)}
        </select>
        <div className="finder-filters">
          <label><input type="checkbox" checked={recent} onChange={()=>{setRecent(!recent);setExpanded(false);}} /> Recent studies only</label>
          <select aria-label="Sort projects" value={alphabetic?"az":"featured"} onChange={(event)=>setAlphabetic(event.target.value==="az")}>
            <option value="featured">Featured first</option><option value="az">Title A–Z</option>
          </select>
        </div>
        <div className="finder-status">
          <span role="status">{shown.length === results.length ? results.length : shown.length+" of "+results.length} {results.length===1?"project":"projects"}</span>
          {selected && <a href={"#project-group-"+selected.id}>Open chapter ↓</a>}
          {(selected || query || recent || alphabetic) && <button type="button" onClick={reset}>Reset</button>}
        </div>
        <ul className="finder-results">
          {shown.map((item)=>(
            <li key={item.href}><a href={item.href}>
              <span><small>{item.discipline.shortTitle}{item.rank>=0 ? (item.href.startsWith("#")?" · Updated":" · Study"):""}</small>
              <strong>{item.title}</strong></span><span aria-hidden="true">→</span>
            </a></li>
          ))}
        </ul>
        {!results.length && <p className="finder-empty">No matching projects. Try another keyword or reset the filters.</p>}
        {shown.length<results.length && <button type="button" className="finder-more" onClick={()=>setExpanded(true)}>Show all {results.length} projects ↓</button>}
        {expanded && !query.trim() && !selected && !recent && !alphabetic && <button type="button" className="finder-more" onClick={()=>{setExpanded(false);document.getElementById("project-directory")?.scrollIntoView();}}>Show fewer ↑</button>}
      </div>
    </nav>
  );
}


function DisciplineProjectIndex({ discipline }: { discipline: (typeof projectDisciplines)[number] }) {
  return (
    <nav className="discipline-project-index" aria-label={`${discipline.title} project index`}>
      <div className="discipline-project-index-heading">
        <span>Projects and related studies</span>
        <strong>{discipline.count}</strong>
      </div>
      <ol>
        {projectDirectory[discipline.id].map((project, index) => (
          <li key={project.href}>
            <a href={project.href}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{project.title}</strong><small>{project.type}</small></div>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function DisciplineFooterNav({ index }: { index: number }) {
  const next = projectDisciplines[index + 1];
  return (
    <nav className="discipline-footer-nav" aria-label="Project chapter navigation">
      <a href="#project-directory">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        <span><small>Project navigation</small><strong>Back to directory</strong></span>
      </a>
      {next ? (
        <a href={`#project-group-${next.id}`}>
          <span><small>Next discipline</small><strong>{next.shortTitle}</strong></span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </a>
      ) : (
        <a href="#certifications">
          <span><small>Continue portfolio</small><strong>Certifications</strong></span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </a>
      )}
    </nav>
  );
}

function ProjectDisciplineHeader({ discipline }: { discipline: (typeof projectDisciplines)[number] }) {
  return (
    <header className="project-discipline-header">
      <div className="project-discipline-number">
        <span>Discipline</span>
        <strong>{discipline.number}</strong>
      </div>
      <div className="project-discipline-copy">
        <p>Engineering project group</p>
        <h3>{discipline.title}</h3>
        <span>{discipline.description}</span>
      </div>
      <div className="project-discipline-count">
        <span>Section scope</span>
        <strong>{discipline.count}</strong>
      </div>
    </header>
  );
}

function TechnicalProjectCollection({ discipline }: { discipline: ProjectDiscipline }) {
  const projects = technicalProjects
    .filter((project) => project.discipline === discipline)
    .sort((a, b) => Number(a.number) - Number(b.number));
  if (!projects.length) return null;

  return (
    <section className="technical-projects discipline-support-projects" aria-label="Focused case studies in this discipline">
      <header className="technical-projects-heading">
        <div>
          <p className="section-label">Focused Case Studies</p>
          <h3>Technical studies</h3>
        </div>
      </header>
      <div className="technical-projects-grid">
        {projects.map((project) => <TechnicalProjectCard project={project} key={project.id} />)}
      </div>
    </section>
  );
}

function AdditionalProjectGallery({ discipline }: { discipline: ProjectDiscipline }) {
  const projects = additionalProjects
    .filter((project) => project.discipline === discipline)
    .sort((a, b) => Number(a.number) - Number(b.number));
  if (!projects.length) return null;
  const hasFeaturedMedia = projects.some((project) => project.media);

  return (
    <section className="additional-projects discipline-additional-projects" aria-label="Related project work in this discipline">
      <header className="additional-projects-heading">
        <div>
          <p className="section-label">Related Technical Work</p>
          <h3>Additional projects</h3>
        </div>
      </header>
      <div className={`additional-projects-grid ${hasFeaturedMedia ? "has-featured-media" : ""}`}>
        {projects.map((project) => (
          <article id={`project-${projectSlug(project.title)}`} className={`additional-project-card ${project.media ? "has-media" : ""}`} key={project.title}>
            <div><span>{project.number}</span><span>{project.category}</span></div>
            <h4>{project.title}</h4>
            <ProjectSummary code={projectSlug(project.title)} />
            <details className="case-background">
              <summary>Project background</summary>
              <p>{project.detail}</p>
            </details>
            {project.media ? (
              <div className="additional-project-media">
                <ProjectGallery media={project.media} label={`${project.title} project evidence`} />
              </div>
            ) : null}
            {project.reportHref || project.reportLinks ? (
              <div className="additional-project-report-links">
                {project.reportHref ? (
                  <a className="additional-project-report" href={project.reportHref} target="_blank" rel="noreferrer">
                    {project.reportLabel || "View Project Report"}
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </a>
                ) : null}
                {project.reportLinks?.map((link) => (
                  <a className="additional-project-report" href={link.href} target="_blank" rel="noreferrer" key={link.href}>
                    {link.label}
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </a>
                ))}
              </div>
            ) : null}
            <strong>{project.tools}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function SelectedProjects() {
  const methods = [
    "Power Flow",
    "Short-Circuit Analysis",
    "Sequence Networks",
    "Continuation Power Flow",
    "Voltage Stability",
    "N-1 Contingency",
    "Transfer Capability",
  ];

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-title">
      <div className="projects-shell">
        <header className="finder-heading">
          <div>
            <p className="section-label">Engineering portfolio</p>
            <h2 id="projects-title">Explore 34 projects</h2>
            <p>Browse seven disciplines or search by tool, skill or project name.</p>
          </div>
          <a href="/studies/index.html">Nine recent studies ↗<small>Explore the calculations, charts and one-page briefs</small></a>
        </header>
        <ProjectDisciplineNav />

        <details className="chapter-fold">
          <summary><span>{projectDisciplines[0].number}</span><strong>{projectDisciplines[0].title}</strong><small>{projectDisciplines[0].count}</small></summary>
          <section id="project-group-delivery" className="project-discipline-section" data-discipline="delivery" aria-label="Project Delivery and Controls projects">
          <ProjectDisciplineHeader discipline={projectDisciplines[0]} />
          <DisciplineProjectIndex discipline={projectDisciplines[0]} />
          <ProjectCaseStudy project={dataCenterDeliveryProject} />
          <DisciplineFooterNav index={0} />
        </section>
        </details>

        <details className="chapter-fold">
          <summary><span>{projectDisciplines[1].number}</span><strong>{projectDisciplines[1].title}</strong><small>{projectDisciplines[1].count}</small></summary>
          <section id="project-group-ai" className="project-discipline-section" data-discipline="ai" aria-label="AI, Data and Technical Operations projects">
          <ProjectDisciplineHeader discipline={projectDisciplines[1]} />
          <DisciplineProjectIndex discipline={projectDisciplines[1]} />
          <ProjectCaseStudy project={aiTelecomRecoveryProject} />
          <DisciplineFooterNav index={1} />
        </section>
        </details>

        <details className="chapter-fold">
          <summary><span>{projectDisciplines[2].number}</span><strong>{projectDisciplines[2].title}</strong><small>{projectDisciplines[2].count}</small></summary>
          <section id="project-group-power" className="project-discipline-section" data-discipline="power" aria-label="Power Systems and Protection projects">
          <ProjectDisciplineHeader discipline={projectDisciplines[2]} />
          <DisciplineProjectIndex discipline={projectDisciplines[2]} />

          <article id="project-01" className="project-case-study" data-project="01" aria-labelledby="ieee-project-title">
          <ProjectChapterHeader number="01" category="Graduate Power Systems Analysis and Control Course" date="March 2026" />

          <header className="project-case-header">
            <div>
              <p className="project-case-context">University of Windsor | ELEC 8900-67</p>
              <h3 id="ieee-project-title">Modified IEEE 14-Bus<br />Power-System Analysis</h3>
            </div>
            <div className="project-case-summary">
              <p className="project-summary-label">Project overview</p>
              <p>
                Led a two-person study of a modified IEEE 14-bus system covering power flow,
                short-circuit analysis, voltage stability, N-1 contingency analysis and transfer
                capability. PSAT supported power-flow studies, while MATLAB was used for network
                and fault calculations.
              </p>
              <dl>
                <div><dt>Role</dt><dd>Project lead | Two-person team</dd></div>
                <div><dt>Tools</dt><dd>PSAT | MATLAB | Simulink</dd></div>
              </dl>
            </div>
          </header>
      <ProjectSummary code="01" />

          <div className="project-case-visual">
            <ProjectGallery media={ieeeProjectMedia} label="IEEE 14-bus project" />
          </div>

          <div className="project-results" aria-label="Selected project findings">
            <div><span>01</span><strong>8 iterations</strong><p>Base-case power flow converged with realistic generator reactive-power limits enforced</p></div>
            <div><span>02</span><strong>39.873 kA</strong><p>Three-phase solid-fault current calculated at Bus 6</p></div>
            <div><span>03</span><strong>Bus 14</strong><p>Better location for capacitor support when system load was increased by 45%</p></div>
            <div><span>04</span><strong>57.25 MW</strong><p>Secure additional transfer limit after the Line 2-4 outage</p></div>
          </div>

          <div className="project-analysis-grid">
            <div className="project-problem">
              <p className="project-block-label">System and objective</p>
              <h4>Evaluate operating limits after targeted network changes.</h4>
              <p>
                The study added a line between Buses 6 and 11, then reduced line and transformer
                impedances and all generator and load powers by 5%. The objective was to quantify
                steady-state behaviour, fault duty, voltage support and secure transfer capability.
              </p>
              <a className="project-report-link" href="/reports/ieee-14-bus-project-report.pdf" target="_blank" rel="noreferrer">
                View Full Project Report
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </a>
            </div>

            <div className="project-analysis-list">
              <div>
                <span>01</span>
                <div><h4>Power flow and reactive limits</h4><p>The base case converged in eight iterations. Generators at Buses 2, 6 and 8 reached reactive limits, showing limited reactive reserve.</p></div>
              </div>
              <div>
                <span>02</span>
                <div><h4>Voltage support</h4><p>Under a 45% load increase, a 47.43 MVAr capacitor bank at Bus 14 left only one bus voltage outside its limit and performed better than the same support placed at Bus 12.</p></div>
              </div>
              <div>
                <span>03</span>
                <div><h4>Bus 6 fault analysis</h4><p>Positive, negative and zero-sequence networks were assembled in MATLAB. The three-phase solid fault was the most severe at 39.873 kA.</p></div>
              </div>
              <div>
                <span>04</span>
                <div><h4>Voltage stability and N-1 security</h4><p>The Line 2-4 outage lowered the Bus 11 loading margin and reduced available transfer capability from 72.70 MW to 57.25 MW.</p></div>
              </div>
            </div>
          </div>

          <footer className="project-methods">
            <p className="project-block-label">Engineering methods</p>
            <div>{methods.map((method) => <span key={method}>{method}</span>)}</div>
          </footer>
          <ProjectEndMarker number="01" />
          </article>
          <TechnicalProjectCollection discipline="power" />
          <AdditionalProjectGallery discipline="power" />
          <DisciplineFooterNav index={2} />
        </section>
        </details>

        <details className="chapter-fold">
          <summary><span>{projectDisciplines[3].number}</span><strong>{projectDisciplines[3].title}</strong><small>{projectDisciplines[3].count}</small></summary>
          <section id="project-group-design" className="project-discipline-section" data-discipline="design" aria-label="Electrical Design and BIM projects">
          <ProjectDisciplineHeader discipline={projectDisciplines[3]} />
          <DisciplineProjectIndex discipline={projectDisciplines[3]} />
          <ProjectCaseStudy project={revitProject} />
          <SchneiderDistributionProject />
          <TechnicalProjectCollection discipline="design" />
          <AdditionalProjectGallery discipline="design" />
          <DisciplineFooterNav index={3} />
        </section>
        </details>

        <details className="chapter-fold">
          <summary><span>{projectDisciplines[4].number}</span><strong>{projectDisciplines[4].title}</strong><small>{projectDisciplines[4].count}</small></summary>
          <section id="project-group-battery" className="project-discipline-section" data-discipline="battery" aria-label="Batteries, EVs and Power Conversion projects">
          <ProjectDisciplineHeader discipline={projectDisciplines[4]} />
          <DisciplineProjectIndex discipline={projectDisciplines[4]} />
          <ProjectCaseStudy project={batteryProject} />
          <TechnicalProjectCollection discipline="battery" />
          <AdditionalProjectGallery discipline="battery" />
          <DisciplineFooterNav index={4} />
        </section>
        </details>

        <details className="chapter-fold">
          <summary><span>{projectDisciplines[5].number}</span><strong>{projectDisciplines[5].title}</strong><small>{projectDisciplines[5].count}</small></summary>
          <section id="project-group-renewable" className="project-discipline-section" data-discipline="renewable" aria-label="Renewable Energy and Sustainability projects">
          <ProjectDisciplineHeader discipline={projectDisciplines[5]} />
          <DisciplineProjectIndex discipline={projectDisciplines[5]} />
          <AdditionalProjectGallery discipline="renewable" />
          <DisciplineFooterNav index={5} />
        </section>
        </details>

        <details className="chapter-fold">
          <summary><span>{projectDisciplines[6].number}</span><strong>{projectDisciplines[6].title}</strong><small>{projectDisciplines[6].count}</small></summary>
          <section id="project-group-computational" className="project-discipline-section" data-discipline="computational" aria-label="Computational and Embedded Systems projects">
          <ProjectDisciplineHeader discipline={projectDisciplines[6]} />
          <DisciplineProjectIndex discipline={projectDisciplines[6]} />
          <TechnicalProjectCollection discipline="computational" />
          <AdditionalProjectGallery discipline="computational" />
          <DisciplineFooterNav index={6} />
        </section>
        </details>
      </div>
    </section>
  );
}

type Credential = {
  name: string;
  provider: string;
  date: string;
  category: string;
  description: string;
  href?: string;
  previewSrc?: string;
};

const credentials: Credential[] = [
  {
    name: "Golden Key International Honour Society",
    provider: "Golden Key International Honour Society",
    date: "December 15, 2026",
    category: "Academic Recognition",
    description: "Lifetime member. Golden Key invites students to join based on academic achievement.",
    href: "/certificates/golden-key.pdf",
    previewSrc: "/assets/certificates/golden-key.webp",
  },
  {
    name: "Master of Engineering Honour Roll",
    provider: "University of Windsor | Faculty of Engineering",
    date: "Graduating Class of 2026",
    category: "Academic Recognition",
    description: "Recognition of outstanding academic achievement throughout the Master of Engineering program.",
    href: "/certificates/university-of-windsor-meng-honour-roll.pdf",
    previewSrc: "/assets/certificates/meng-honour-roll.webp",
  },
  {
    name: "Revit MEP Electrical Masterclass",
    provider: "Udemy",
    date: "June 20, 2026 | 17.5 hours",
    category: "Electrical Design & BIM",
    description: "Electrical modelling, system coordination, family modification and drawing-sheet production in Revit MEP.",
    href: "/certificates/revit-mep-electrical-certificate.pdf",
    previewSrc: "/assets/certificates/revit-mep.webp",
  },
  {
    name: "AutoCAD Electrical 2026: Tutorials, Exercises, and Projects",
    provider: "CADCIM Technologies | Udemy",
    date: "May 29, 2026 | 6.5 hours",
    category: "Electrical Design",
    description: "Applied AutoCAD Electrical to a motor control centre schematic and its corresponding panel layout.",
    href: "/certificates/autocad-electrical-2026.pdf",
    previewSrc: "/assets/certificates/autocad-electrical.webp",
  },
  {
    name: "OSPE Membership",
    provider: "Ontario Society of Professional Engineers",
    date: "September 12, 2025 | Member No. 40057096",
    category: "Professional Membership",
    description: "This document records my membership in the Ontario Society of Professional Engineers. OSPE membership does not confer P.Eng. licensure.",
    href: "/certificates/ospe-membership-certificate.pdf",
    previewSrc: "/assets/certificates/ospe-membership-certificate.webp",
  },
  {
    name: "Generative AI for Everyone",
    provider: "DeepLearning.AI | Coursera",
    date: "November 29, 2025",
    category: "AI & Professional Development",
    description: "Foundations of generative AI, its capabilities and limits, and responsible use in professional workflows.",
    href: "/certificates/generative-ai-for-everyone.pdf",
    previewSrc: "/assets/certificates/generative-ai-for-everyone.webp",
  },
  {
    name: "Procurement & Sourcing Introduction",
    provider: "Rutgers University | Coursera",
    date: "December 19, 2025",
    category: "Procurement",
    description: "Supplier sourcing, procurement structure and the commercial foundations of purchasing decisions.",
    href: "/certificates/procurement-sourcing-introduction.pdf",
    previewSrc: "/assets/certificates/procurement-sourcing-introduction.webp",
  },
  {
    name: "Procurement Basics",
    provider: "Rutgers University | Coursera",
    date: "December 25, 2025",
    category: "Procurement",
    description: "Covered purchasing terminology, supplier processes and the information buyers use to compare offers.",
    href: "/certificates/procurement-basics.pdf",
    previewSrc: "/assets/certificates/procurement-basics.webp",
  },
  {
    name: "Electrical Distribution Phase 2",
    provider: "Schneider Electric Engineering Lab | Egyptian Engineers Syndicate",
    date: "August 2023 | 24 hours",
    category: "Power Systems & Design",
    description: "MV and LV distribution, substation arrangements, motor control, power quality, outdoor lighting and lightning protection.",
    href: "/certificates/schneider-electrical-distribution-phase-2.pdf",
    previewSrc: "/assets/certificates/schneider-phase-2.webp",
  },
  {
    name: "Electrical Distribution Phase 1",
    provider: "Schneider Electric Engineering Lab | Egyptian Engineers Syndicate",
    date: "July 2023 | 24 hours",
    category: "Electrical Distribution",
    description: "Load estimation, LV distribution, protection, lighting, cables, single-line diagrams and earthing.",
    href: "/certificates/schneider-electrical-distribution-phase-1.pdf",
    previewSrc: "/assets/certificates/schneider-phase-1.webp",
  },
  {
    name: "KNX Building Automation",
    provider: "Schneider Electric Engineering Lab",
    date: "July 2023",
    category: "Building Systems",
    description: "Introduction to KNX building-automation architecture, devices and system applications.",
    href: "/certificates/schneider-knx-building-automation.pdf",
    previewSrc: "/assets/certificates/schneider-knx.webp",
  },
  {
    name: "Electrical Maintenance Training",
    provider: "Khalda Petroleum Company (Apache)",
    date: "August 20 to September 3, 2022",
    category: "Industrial Training",
    description: "Field training in medium-voltage systems, transformers, submersible pump motors, variable-speed drives, maintenance and site safety.",
    href: "/certificates/khalda-petroleum-electrical-training.pdf",
    previewSrc: "/assets/certificates/khalda-petroleum-electrical-training.webp",
  },
  {
    name: "Solar Energy Training - El Serag Project",
    provider: "Smart Solar Company",
    date: "September 30, 2021",
    category: "Solar Energy",
    description: "Practical training in rooftop photovoltaic installation on the El Serag Refrigerator Project.",
    href: "/certificates/smart-solar-training.pdf",
    previewSrc: "/assets/certificates/smart-solar-training.webp",
  },
  {
    name: "Renewable Energy Technologies",
    provider: "New and Renewable Energy Authority (NREA)",
    date: "August 1 to September 3, 2020 | 4 weeks",
    category: "Renewable Energy",
    description: "Four-week training program in renewable-energy technologies and their electrical-energy applications.",
    href: "/certificates/nrea-renewable-energy-technologies.pdf",
    previewSrc: "/assets/certificates/nrea-renewable-energy-technologies.webp",
  },
  {
    name: "Photovoltaic Manufacturing & Renewable Energy Training",
    provider: "Arab Organization for Industrialization | AREECO",
    date: "July 24 to 28, 2022",
    category: "Renewable Energy",
    description: "Practical training in photovoltaic manufacturing processes and renewable-energy systems through AREECO, part of the Arab Organization for Industrialization.",
    href: "/certificates/areeco-renewable-energy-training.pdf",
    previewSrc: "/assets/certificates/areeco-renewable-energy-training.webp",
  },
  {
    name: "Automotive & Renewable Energy Summer School",
    provider: "Europ.Education | Italy",
    date: "September 20 to 29, 2022",
    category: "International Training",
    description: "Ten-day international program combining automotive engineering and renewable-energy learning in Italy.",
    href: "/certificates/automotive-renewable-energy-summer-school-italy.pdf",
    previewSrc: "/assets/certificates/automotive-renewable-energy-summer-school-italy.webp",
  },
  {
    name: "Innovation Formula: Engine & Performance",
    provider: "Museo Ferrari | Europ.Education",
    date: "September 21, 2022",
    category: "Automotive Engineering",
    description: "Workshop focused on engine architecture and performance within Ferrari's Innovation Formula program.",
    href: "/certificates/ferrari-engine-performance-workshop.pdf",
    previewSrc: "/assets/certificates/ferrari-engine-performance-workshop.webp",
  },
  {
    name: "Innovation Formula: Vehicle Dynamics & Aerodynamics",
    provider: "Museo Ferrari | Europ.Education",
    date: "September 21, 2022",
    category: "Automotive Engineering",
    description: "Workshop focused on vehicle dynamics and aerodynamics in high-performance automotive applications.",
    href: "/certificates/ferrari-vehicle-dynamics-aerodynamics-workshop.pdf",
    previewSrc: "/assets/certificates/ferrari-vehicle-dynamics-aerodynamics-workshop.webp",
  },
  {
    name: "Italy Engineering Winter Workshop",
    provider: "Europ.Education | PIN - Polo Universitario Citta di Prato",
    date: "January 25 to February 3, 2020",
    category: "International Training",
    description: "Engineering winter workshop completed in Italy during undergraduate electrical-energy study.",
    href: "/certificates/italy-engineering-winter-workshop.pdf",
    previewSrc: "/assets/certificates/italy-engineering-winter-workshop.webp",
  },
  {
    name: "SmallSat Workshop",
    provider: "National Authority for Remote Sensing & Space Sciences | AASTMT",
    date: "August 28 to September 2, 2021",
    category: "Technical Workshop",
    description: "Six-day workshop introducing small-satellite systems through Egypt's national remote-sensing authority and AASTMT.",
    href: "/certificates/smallsat-workshop.pdf",
    previewSrc: "/assets/certificates/smallsat-workshop.webp",
  },
  {
    name: "8th Egyptian Robot Olympiad - National Finals",
    provider: "Egypt World Robot Olympiad | IDEASGYM",
    date: "September 12, 2018",
    category: "Robotics Competition",
    description: "Participation in the National Finals Senior High category of the 8th Egyptian Robot Olympiad.",
    href: "/certificates/egyptian-robot-olympiad-2018.pdf",
    previewSrc: "/assets/certificates/egyptian-robot-olympiad-2018.webp",
  },
];

function EducationSection() {
  const mengCourses = [
    "Power System Analysis & Control",
    "Advanced Energy Storage Systems",
    "EV Power Conversion",
    "Engineering Project Management",
    "Image Processing",
    "MATLAB & Simulink",
    "Engineering Technical Communications",
    "Engineering Mathematics",
  ];

  const bscAreas = [
    "Power Systems",
    "Power Electronics",
    "Electrical Machines",
    "High Voltage",
    "Protection",
    "Control Systems",
    "Renewable Energy",
    "Electrical Design",
  ];

  return (
    <section id="education" className="education-section" aria-labelledby="education-title">
        <div className="education-shell">
          <header className="education-heading">
            <div>
              <p className="section-label section-label-light">Education</p>
              <h2 id="education-title">Degrees and specializations</h2>
            </div>
          </header>

          <div className="education-grid">
            <article className="education-card education-card-meng">
              <div className="education-card-index"><span>01</span><span>Graduate Education</span></div>
              <div className="education-card-main">
                <p>University of Windsor</p>
                <h3>Master of Engineering in Electrical and Computer Engineering</h3>
                <span className="education-program-note">Co-operative Education | January 2025 to April 2026</span>
                <div className="education-grade">
                  <strong>93.13%</strong>
                  <div><span>3.73 / 4.0</span><span>Honour Roll</span></div>
                </div>
                <a id="honour-roll-evidence" className="education-honour-link" href="/certificates/university-of-windsor-meng-honour-roll.pdf" target="_blank" rel="noreferrer">
                  <span>Academic Recognition</span>
                  <strong>View Honour Roll document</strong>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                </a>
                <a className="education-honour-link" href="/certificates/golden-key.pdf" target="_blank" rel="noreferrer">
                  <span>Lifetime member · December 2026</span>
                  <strong>Golden Key International Honour Society ↗</strong>
                </a>
                <figure className="education-photo">
                  <img src="/assets/education/meng-graduation.webp" alt="Ahmed Elmetwally at his Master of Engineering graduation wearing honour cords" loading="lazy" />
                  <figcaption>Master of Engineering graduation | Honour cords and academic recognition</figcaption>
                </figure>
                <p className="education-summary">
                  I completed a co-op term at PowerCo Canada and used MATLAB, Simulink and PSAT to analyse power systems, energy storage and EV power conversion. My coursework also covered engineering project management.
                </p>
              </div>
              <div className="education-coursework" aria-label="Master of Engineering coursework">
                <p>Selected coursework</p>
                <div>{mengCourses.map((course) => <span key={course}>{course}</span>)}</div>
              </div>
            <div className="degree-links"><a href="#project-01">Power system analysis →</a><a href="#role-powerco">Co-op at PowerCo →</a></div>
            </article>

            <article className="education-card education-card-bsc">
              <div className="education-card-index"><span>02</span><span>Undergraduate Education</span></div>
              <div className="education-card-main">
                <p>Arab Academy for Science and Technology | Cairo, Egypt</p>
                <h3>Bachelor of Science in Electrical Energy Engineering</h3>
                <span className="education-program-note">ABET-accredited | September 2018 to July 2023</span>
                <div className="education-grade">
                  <strong>95%</strong>
                  <div><span>3.8 / 4.0</span><span>Excellent with Honours | Ranked in the top three</span></div>
                </div>
                <figure className="education-photo education-photo-bsc">
                  <img src="/assets/education/bsc-graduation.webp" alt="Ahmed Elmetwally at his Bachelor of Science graduation holding his degree certificate" loading="lazy" />
                  <figcaption>Bachelor of Science graduation | Electrical Energy Engineering</figcaption>
                </figure>
                <p className="education-summary">
                  I studied electrical machines, power systems, protection, power electronics, control, high voltage and renewable energy. For my graduation project, I led a team of four that built a battery swapping station for electric scooters.
                </p>
              </div>
              <div className="education-coursework" aria-label="Bachelor of Science technical areas">
                <p>Technical foundation</p>
                <div>{bscAreas.map((area) => <span key={area}>{area}</span>)}</div>
              </div>
            <div className="degree-links"><a href="#project-06">Battery swapping prototype →</a><a href="#project-02">Protection studies →</a></div>
            </article>
          </div>
        </div>
    </section>
  );
}

const credentialGroups = [
  { title: "All records", categories: [] },
  { title: "Recognition and membership", categories: ["Academic Recognition", "Professional Membership"] },
  { title: "Electrical design", categories: ["Electrical Design & BIM", "Electrical Design", "Power Systems & Design", "Electrical Distribution", "Building Systems"] },
  { title: "Energy and fieldwork", categories: ["Solar Energy", "Renewable Energy", "Industrial Training"] },
  { title: "AI and procurement", categories: ["AI & Professional Development", "Procurement"] },
  { title: "Workshops and competitions", categories: ["International Training", "Automotive Engineering", "Technical Workshop", "Robotics Competition"] },
];
const credentialIndex: PortfolioSearchItem[] = credentials.map(c => ({
  title: c.name, summary: c.provider, keywords: [c.category, c.description], category: "Supporting document", href: c.href || "#certifications",
}));
function CertificationsContact() {
  const [filter, setFilter] = useState(0);
  const [allRecords, setAllRecords] = useState(false);
  const groups = credentialGroups.map(g => ({ ...g, items: credentials.filter(c => !g.categories.length || g.categories.includes(c.category)) }));
  const selected = groups[filter];
  const visibleRecords = filter || allRecords ? selected.items : selected.items.slice(0,6);
  const contactInterests = [
    "Power Systems",
    "Electrical Design",
    "Renewable Energy",
    "EV Batteries",
    "Project Coordination",
    "Supplier Engineering",
  ];

  return (
    <>
      <section id="certifications" className="certifications-section" aria-labelledby="certifications-title">
        <div className="certifications-shell">
          <header className="certifications-heading">
            <div>
              <p className="section-label">Certifications &amp; Training</p>
              <h2 id="certifications-title">Credentials and training</h2>
            </div>
            <div className="certifications-intro">
              <p>
                Browse academic recognition, professional membership, courses and field training. Each entry links to its supporting document.
              </p>
            </div>
          </header>

          <div className="credential-filter" role="group" aria-label="Filter records">
            {groups.map((group, index) => (
              <button type="button" key={group.title} aria-pressed={filter===index} onClick={()=>{ setFilter(index); setAllRecords(false); }}>
                {group.title} <span>{group.items.length}</span>
              </button>
            ))}
          </div>
          <p className="credential-count" role="status">Showing {visibleRecords.length} of {credentials.length} records</p>
          <div className="certification-grid">
            {visibleRecords.map((credential) => (
              <article className="certification-card" key={credential.name}>
                <div className="certification-topline">
                  <span>{String(credentials.indexOf(credential) + 1).padStart(2, "0")}</span>
                  <span>{credential.category}</span>
                </div>
                {credential.previewSrc && credential.href ? (
                  <a className="certification-preview" href={credential.href} target="_blank" rel="noreferrer" aria-label={`View ${credential.name} credential`}>
                    <img src={credential.previewSrc} alt={`${credential.name} document for Ahmed Elmetwally`} loading="lazy" />
                  </a>
                ) : null}
                <h3>{credential.name}</h3>
                <p className="certification-provider">{credential.provider}</p>
                <p className="certification-description">{credential.description}</p>
                <div className="certification-footer">
                  <time>{credential.date}</time>
                  {credential.href ? (
                    <a href={credential.href} target="_blank" rel="noreferrer">
                      View document
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                    </a>
                  ) : <span>Training record</span>}
                </div>
              </article>
            ))}
          </div>
          {filter === 0 && <button className="records-more" type="button" aria-expanded={allRecords} onClick={() => { if (allRecords) document.getElementById("certifications")?.scrollIntoView(); setAllRecords(!allRecords); }}>{allRecords ? "Show fewer records" : "View all "+credentials.length+" records"}</button>}
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="contact-grid-lines" aria-hidden="true" />
        <div className="contact-shell">
          <div className="contact-copy">
            <p className="section-label section-label-light">Contact</p>
            <h2 id="contact-title">Contact Ahmed</h2>
            <p>
              I’m based in Mississauga, Ontario. Get in touch to discuss a project, compare design approaches or ask about the calculations behind my work.
            </p>
            <div className="contact-interests" aria-label="Areas of interest">
              {contactInterests.map((interest) => <span key={interest}>{interest}</span>)}
            </div>
          </div>

          <div className="contact-links" aria-label="Contact details">
            <a href="mailto:ahmedoelmetwally@gmail.com">
              <span>01 | Email</span>
              <strong>ahmedoelmetwally@gmail.com</strong>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
            <a href="https://www.linkedin.com/in/ahmedoelmetwally/" target="_blank" rel="noreferrer">
              <span>02 | LinkedIn</span>
              <strong>linkedin.com/in/ahmedoelmetwally</strong>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
            <a href="/resume/Ahmed-ElMetwally-Resume.pdf" target="_blank" rel="noreferrer">
              <span>03 | Résumé</span>
              <strong>View résumé (PDF)</strong>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          </div>
        </div>
        <footer className="site-footer">
          <p>© 2026 Ahmed Elmetwally</p>
          <p>Electrical Engineering Portfolio</p>
          <a href="#hero">Back to top <span aria-hidden="true">↑</span></a>
        </footer>
      </section>
    </>
  );
}

function DrawingSpotlight() {
  const [active, setActive] = useState(0);
  const views = [
    { title: "Overview", file: "overview", alt: "Coordinated Revit view of the rack rows, overhead routes and electrical rooms" },
    { title: "Equipment", file: "equipment", alt: "Electrical equipment and cable tray layout with the rack rows isolated" },
    { title: "Floor plan", file: "plan", alt: "Power distribution plan showing five rack rows between the electrical rooms" },
  ];
  const view = views[active];
  return (
    <aside className="drawing-spot" aria-labelledby="spot-title">
      <div className="spot-intro"><span>Project spotlight</span><span>Revit + ETAP</span></div>
      <h2 id="spot-title">Data centre critical power</h2>
      <div className="plate">
        <div className="plate-controls" role="group" aria-label="Choose a Revit drawing">
          {views.map((v, i) => (
            <button key={v.file} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{v.title}</button>
          ))}
        </div>
        <a className="plate-link" href="/assets/northline/coordination.pdf" target="_blank" rel="noreferrer" aria-label="Open all eight coordination drawings (PDF)">
          <img loading="lazy" decoding="async" src={`/assets/northline/${view.file}.webp`} alt={view.alt} width="1541" height="945" />
          <span>8 drawings ↗</span>
        </a>
      </div>
      <p>For a 1 MW IT load, I compared seven operating cases to see how maintenance could affect voltage at 50 dual-fed racks.</p>
      <a className="case-link" href="/studies/p01-data-centre-critical-power/index.html">Read the voltage study <span aria-hidden="true">→</span></a>
    </aside>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedSearchQuery
    ? [...fullSearchIndex, ...credentialIndex].filter((item) => matchesSearch(item, normalizedSearchQuery))
    : portfolioSearchItems.slice(0, 5);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (searchButtonRef.current?.getAttribute("aria-expanded") === "true") searchButtonRef.current.focus();
        if (menuButtonRef.current?.getAttribute("aria-expanded") === "true") menuButtonRef.current.focus();
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    searchInputRef.current?.focus();

    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node;
      if (searchPanelRef.current?.contains(target) || searchButtonRef.current?.contains(target)) return;
      setSearchOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [searchOpen]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(
      ".featured-heading, .featured-stage-shell, .about-heading, .about-focus, .impact-grid, .expertise-heading, .expertise-grid, .experience-heading, .experience-role, .additional-experience, .projects-heading, .project-discipline-nav, .project-discipline-header, .project-case-study, .technical-project-card, .additional-projects-grid, .education-heading, .education-card, .certifications-heading, .certification-grid, .contact-copy, .contact-links"
    ));

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("reveal-visible"));
      return;
    }

    targets.forEach((target, index) => {
      target.classList.add("reveal-item");
      target.style.setProperty("--reveal-delay", `${(index % 4) * 80}ms`);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.01 });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const showChapter = (item: HTMLElement | null) => {
      const chapter = item?.closest<HTMLDetailsElement>("details.chapter-fold");
      if (chapter) chapter.open = true;
    };
    const onHash = () => {
      const item = document.getElementById(location.hash.slice(1));
      if (!item?.closest("details.chapter-fold")) return;
      showChapter(item);
      item.scrollIntoView();
    };
    onHash();
    window.addEventListener("hashchange",onHash);
    const onAnchorClick = (event: MouseEvent) => {
      const origin = event.target as Element | null;
      const anchor = origin?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.classList.contains("skip-content")) return;
      const targetId = anchor.getAttribute("href")?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      showChapter(target);
      event.preventDefault();
      window.cancelAnimationFrame(frame);
      const start = window.scrollY;
      const destination = Math.max(0, target.getBoundingClientRect().top + start - 82);

      if (reducedMotion) {
        window.scrollTo(0, destination);
      } else {
        const startedAt = performance.now();
        const duration = 620;
        const step = (now: number) => {
          const progress = Math.min(1, (now - startedAt) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          window.scrollTo(0, start + (destination - start) * eased);
          if (progress < 1) frame = window.requestAnimationFrame(step);
        };
        frame = window.requestAnimationFrame(step);
      }

      window.history.replaceState(null, "", `#${targetId}`);
    };

    document.addEventListener("click", onAnchorClick);
    return () => {
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("hashchange",onHash);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-content" href="#main-content">Skip to main content</a>
      <Script src="/studies/inspect.js" strategy="afterInteractive" />
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-shell">
          <a className="brand" href="#hero" aria-label="Ahmed Elmetwally, home">
            <span className="brand-portrait" aria-hidden="true">
              <img src="/assets/about/ahmed-portrait.webp" alt="" />
            </span>
            <span>Ahmed Elmetwally</span>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.label} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button
              ref={searchButtonRef}
              className={`header-search-button ${searchOpen ? "is-open" : ""}`}
              type="button"
              aria-label={searchOpen ? "Close portfolio search" : "Search portfolio"}
              aria-expanded={searchOpen}
              aria-controls="portfolio-search"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((value) => !value);
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
              <span>Search</span>
            </button>
            <a className="nav-cta" href="#contact">Let&apos;s Connect</a>
            <button
              ref={menuButtonRef}
              className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen((value) => !value);
              }}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <div
          ref={searchPanelRef}
          id="portfolio-search"
          className={`portfolio-search-panel ${searchOpen ? "is-open" : ""}`}
          role="search"
          aria-label="Search Ahmed Elmetwally's portfolio"
          inert={!searchOpen} aria-hidden={!searchOpen}
        >
          <div className="portfolio-search-head">
            <div>
              <span>Portfolio Search</span>
              <strong>Search by project, employer, skill or credential.</strong>
            </div>
            <button type="button" onClick={() => { setSearchOpen(false); searchButtonRef.current?.focus(); }} aria-label="Close portfolio search">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <label className="portfolio-search-input" htmlFor="portfolio-search-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
            <input
              ref={searchInputRef}
              id="portfolio-search-field"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search projects, skills, employers or credentials"
              autoComplete="off"
            />
            {searchQuery ? (
              <button type="button" onClick={() => setSearchQuery("")} aria-label="Clear search">Clear</button>
            ) : <kbd>ESC</kbd>}
          </label>
          <div className="portfolio-search-keywords" aria-label="Suggested searches">
            <span>Suggested searches</span>
            <div>
              {popularSearchKeywords.map((keyword) => (
                <button key={keyword} type="button" onClick={() => setSearchQuery(keyword)}>{keyword}</button>
              ))}
            </div>
          </div>
          <div className="portfolio-search-results" aria-live="polite">
            <div className="portfolio-search-results-head">
              <span>{normalizedSearchQuery ? `${searchResults.length} matches` : "Suggested paths"}</span>
              <small>Select a section or supporting document</small>
            </div>
            {searchResults.length ? (
              <div className="portfolio-search-result-list">
                {searchResults.map((item) => (
                  <a key={`${item.title}-${item.href}`} href={item.href} onClick={() => setSearchOpen(false)}>
                    <span>{item.category}</span>
                    <strong>{item.title}</strong>
                    <p>{item.summary}</p>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </a>
                ))}
              </div>
            ) : (
              <p className="portfolio-search-empty">No matches. Try Electrical Design, Power Systems, EV Batteries, Procurement or MATLAB.</p>
            )}
          </div>
        </div>
        <nav
          id="mobile-navigation" inert={!menuOpen}
          className={`mobile-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Mobile navigation"
        >
          <div className="mobile-nav-inner">
            {navItems.map((item, index) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
              </a>
            ))}
            <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s Connect
            </a>
          </div>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section id="hero" className="landing" aria-labelledby="hero-title">
          <div className="landing-layout">
            <div className="identity">
              <p className="availability">Field/Office Coordinator · Kiewit’s Ganotec District</p>
              <div className="nameplate">
                <img src="/assets/about/ahmed-portrait.webp" alt="Ahmed Elmetwally" />
                <h1 id="hero-title">Ahmed<br />Elmetwally</h1>
              </div>
              <p className="degree-line">MEng · Electrical and Computer Engineering</p>
              <p className="positioning">I work in industrial construction and study how electrical systems perform under load, from data centres to EV charging depots.</p>
              <p className="experience-line">I lead by setting clear priorities and asking my team what I’ve missed. When a plan falls short, I try a different approach and follow through.</p>
              <div className="landing-actions">
                <a className="button button-primary" href="#projects">Browse 34 projects <span aria-hidden="true">↓</span></a>
                <a className="button button-secondary" href="/resume/Ahmed-ElMetwally-Resume.pdf" target="_blank" rel="noreferrer">Résumé <span aria-hidden="true">↗</span></a>
                <a className="landing-contact" href="#contact">Contact</a>
              </div>
            </div>
            <DrawingSpotlight />
          </div>
          <div className="landing-foot">
            <details>
              <summary>Career highlights and education</summary>
              <div className="profile-grid">
                <div><p className="profile-bio">I led a team of four that built a battery swapping station for electric scooters. At Telecom Egypt, I helped recover 103,000 devices and save about US$120,000. At PowerCo Canada, I compared 14 solar suppliers and built a three-year electricity price forecast.</p>
              <ul className="hero-meta" aria-label="Professional details">
                <li><span>Education</span>Master of Engineering (MEng)</li>
                <li><span>Professional goal</span>Obtain a licence through Professional Engineers Ontario (PEO).</li>
                <li><span>Focus</span>Electrical engineering, renewable energy engineering, and electrical and computer engineering</li>
              </ul></div>
                <div className="visual-proof" aria-label="Academic results">
                <div className="proof-row">
                  <div>
                    <span className="proof-institution">University of Windsor</span>
                    <p>MEng Honour Roll · Golden Key lifetime member</p>
                  </div>
                  <strong className="proof-grade">
                    <span className="grade-main">93.13%</span>
                    <small>3.73/4</small>
                  </strong>
                </div>
                <div className="proof-row">
                  <div>
                    <span className="proof-institution">Arab Academy for Science and Technology</span>
                    <span className="proof-accreditation">ABET-accredited program</span>
                    <p>BSc Electrical Energy Engineering | Excellent with Honours</p>
                  </div>
                  <strong className="proof-grade">
                    <span className="grade-main">95%</span>
                    <small>3.8/4</small>
                  </strong>
                </div>
              </div>

              </div>
            </details>
            <a href="#featured">Selected work ↓</a>
          </div>
      <nav className="floating-contact-dock" aria-label="Quick contact">
        <a className="floating-contact-primary" href="#contact">
          <span>Let&apos;s Connect</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
        </a>
        <a href="mailto:ahmedoelmetwally@gmail.com" aria-label="Email Ahmed Elmetwally">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" /></svg>
          <span>Email</span>
        </a>
        <a href="https://www.linkedin.com/in/ahmedoelmetwally/" target="_blank" rel="noreferrer" aria-label="Ahmed Elmetwally on LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9v8M7 6.5v.01M11 17v-4.5a3 3 0 0 1 6 0V17M11 9v8" /></svg>
          <span>LinkedIn</span>
        </a>
      </nav>
        </section>

        <FeaturedWork />
        <AboutExpertise />
        <ProfessionalExperience />
        <EducationSection />
        <SelectedProjects />
        <CertificationsContact />
      </main>

    </div>
  );
}
