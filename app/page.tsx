"use client";

import { useEffect, useMemo, useState } from "react";

type Task = { id:string; title:string; detail:string; proof:string; minutes:number; track:"Foundation"|"Build"|"Career" };
const tasks:Task[] = [
  {id:"map",title:"Draw the autonomy stack",detail:"Explain how OAK-D, ROS 2, MAVLink, PX4 and Pixhawk pass data.",proof:"1 architecture diagram + 2-minute voice explanation",minutes:45,track:"Foundation"},
  {id:"linux",title:"Linux flight lab",detail:"Practice logs, processes, serial devices and networking.",proof:"Command notebook with 12 annotated commands",minutes:60,track:"Foundation"},
  {id:"ros",title:"ROS 2 pub/sub loop",detail:"Create a telemetry publisher and a safety-monitor subscriber in Python.",proof:"Runnable repo + terminal recording",minutes:90,track:"Build"},
  {id:"sitl",title:"PX4 SITL first flight",detail:"Arm, take off, visit a waypoint and land safely in simulation.",proof:"Flight log + 30-second screen capture",minutes:120,track:"Build"},
  {id:"intro",title:"Team intro package",detail:"Write your 30-second pitch and define the complementary teammates you need.",proof:"Pitch recording + one-page capability card",minutes:35,track:"Career"},
];
const skills = [["ROS 2",1,"Topics, services, launch files"],["PX4 + MAVSDK",0,"SITL, offboard control, failsafes"],["Perception",1,"OpenCV, depth, confidence"],["Planning",1,"Occupancy grids, A*, local avoidance"],["Systems",3,"State, recovery, telemetry, APIs"]] as const;
const phases = [
  {month:"AUG",name:"Map the system",status:"ACTIVE",desc:"Flight stack, Linux, Python/C++ bridge",outcome:"You can explain every component and own the integration plan."},
  {month:"SEP",name:"Fly in simulation",status:"NEXT",desc:"ROS 2, PX4 SITL, MAVSDK, OpenCV",outcome:"A simulated drone completes a safe autonomous mission."},
  {month:"OCT",name:"Build for uncertainty",status:"LOCKED",desc:"Depth, VIO, planning, recovery",outcome:"A GPS-denied demo handles one real failure gracefully."},
  {month:"NOV",name:"Ship at Stanford",status:"LOCKED",desc:"Team roles, demo, mentor questions",outcome:"A memorable end-to-end system and a strong technical story."},
];

export default function Home(){
  const [done,setDone]=useState<string[]>([]); const [focus,setFocus]=useState(0); const [note,setNote]=useState("");
  useEffect(()=>{const saved=localStorage.getItem("dronehacks-progress"); if(saved)setDone(JSON.parse(saved));},[]);
  const toggle=(id:string)=>{const next=done.includes(id)?done.filter(x=>x!==id):[...done,id];setDone(next);localStorage.setItem("dronehacks-progress",JSON.stringify(next));};
  const progress=Math.round(done.length/tasks.length*100);
  const hours=useMemo(()=>Math.round(tasks.filter(t=>done.includes(t.id)).reduce((n,t)=>n+t.minutes,0)/6)/10,[done]);
  return <main>
    <header className="topbar"><div className="brand"><span className="brandmark">DH</span><span>MISSION CONTROL</span></div><div className="event-chip"><span className="live-dot"/> STANFORD · NOV 6–8, 2026</div><button className="avatar" aria-label="Shiyue profile">SW</button></header>
    <section className="hero shell"><div><p className="eyebrow">AUTONOMY SOFTWARE · PREPARATION OS</p><h1>From backend engineer<br/>to <em>flight systems builder.</em></h1><p className="lede">A 12-week mission plan built around your strengths: AI systems, orchestration, recovery and turning complex modules into one reliable stack.</p></div><div className="countdown"><span>MISSION T−</span><strong>83</strong><small>DAYS</small><div className="count-line"><i style={{width:`${progress}%`}}/></div><p>{progress}% of August launch checklist complete</p></div></section>
    <section className="stats shell"><div><span>ROLE</span><strong>Autonomy Software</strong><small>Perception · Integration · Safety</small></div><div><span>FOCUS HOURS</span><strong>{hours}<b> / 100</b></strong><small>Evidence-backed preparation</small></div><div><span>CURRENT PHASE</span><strong>01 · ORIENTATION</strong><small>Map the complete flight stack</small></div><div><span>WEEKLY STREAK</span><strong>{done.length?"1 WEEK":"READY"}</strong><small>Consistency over cramming</small></div></section>
    <section className="shell section"><div className="section-head"><div><p className="eyebrow">THE FLIGHT PLAN</p><h2>Four phases. One working system.</h2></div><p>Each phase ends with something you can show—not just something you watched.</p></div><div className="timeline">{phases.map((p,i)=><article className={`phase ${i===0?"active":""}`} key={p.month}><div className="phase-top"><span>{p.month}</span><b>{p.status}</b></div><h3><i>0{i+1}</i>{p.name}</h3><p>{p.desc}</p><small>EXIT CRITERIA</small><blockquote>{p.outcome}</blockquote></article>)}</div></section>
    <section className="workspace shell"><div className="mission-panel"><div className="panel-head"><div><p className="eyebrow">THIS WEEK · LAUNCH CHECKLIST</p><h2>Build the mental model</h2></div><span>{done.length}/{tasks.length} VERIFIED</span></div><div className="task-list">{tasks.map((t,i)=><button className={`task ${done.includes(t.id)?"done":""}`} onClick={()=>toggle(t.id)} key={t.id}><span className="check">{done.includes(t.id)?"✓":i+1}</span><span className="task-copy"><b>{t.title}</b><small>{t.detail}</small><em>PROOF → {t.proof}</em></span><span className="task-meta">{t.track}<b>{t.minutes}m</b></span></button>)}</div></div>
      <aside><div className="skill-card"><p className="eyebrow">SKILL RADAR</p><h3>Your technical delta</h3>{skills.map(([name,level,detail])=><div className="skill" key={name}><div><b>{name}</b><span>{detail}</span></div><div className="bars">{[1,2,3,4].map(n=><i className={n<=level?"filled":""} key={n}/>)}</div></div>)}<p className="advantage"><span>YOUR EDGE</span>Systems is already your strongest lane. We’ll use it to anchor the unfamiliar robotics pieces.</p></div>
      <div className="focus-card"><p className="eyebrow">TODAY’S FOCUS</p><div className="focus-row"><button onClick={()=>setFocus(Math.max(0,focus-25))}>−</button><strong>{focus}<small> min</small></strong><button onClick={()=>setFocus(focus+25)}>+</button></div><textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="What did you build or learn?" aria-label="Learning note"/><button className="log-btn" onClick={()=>setNote("")}>LOG SESSION →</button></div></aside>
    </section>
    <section className="identity shell"><p className="eyebrow">THE NORTH STAR</p><blockquote>“I don’t need to know every piece of hardware. I need to make the whole autonomous system <em>work together safely.</em>”</blockquote><div><span>SHIYUE WANG</span><b>UCLA · MATHEMATICS OF COMPUTATION · AI SYSTEMS</b></div></section>
    <footer className="shell"><span>DRONEHACKS MISSION CONTROL</span><span>BUILT FOR STANFORD HORIZONS · 2026</span></footer>
  </main>;
}
