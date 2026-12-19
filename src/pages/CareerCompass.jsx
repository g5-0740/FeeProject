
import React, {useMemo,useState} from "react";
import {Check,Target,Sparkles,Clock3,BookOpen,Code2,Trophy,RotateCcw,ArrowRight} from "lucide-react";
import {Link} from "react-router-dom";
import {roadmapTasks} from "../data";
import {useHyra} from "../context/HyraContext";
import {PageHeading,Eyebrow} from "../components/UI";

const skillOptions=["HTML","CSS","JavaScript","React","Git","Python","SQL","Figma","Communication","Problem solving"];
const goals=["Frontend Development","Backend Development","UI/UX Design","Data Analytics","Cybersecurity","Software Development"];

export default function CareerCompass(){
 const {profile,setProfile,completedTasks,toggleTask,resetProgress}=useHyra();
 const [draft,setDraft]=useState(profile);

 const completed=completedTasks.length;
 const percent=Math.round(completed/roadmapTasks.length*100);

 const recommended=useMemo(()=>({
  "Frontend Development":["HTML","CSS","JavaScript","React","Git"],
  "Backend Development":["JavaScript","Python","SQL","Git","Problem solving"],
  "UI/UX Design":["Figma","Communication","Problem solving"],
  "Data Analytics":["SQL","Python","Problem solving"],
  "Cybersecurity":["Python","Problem solving"],
  "Software Development":["JavaScript","Python","Git","Problem solving"]
 }[draft.goal]||["HTML","CSS","JavaScript"]),[draft.goal]);

 const missing=recommended.filter(s=>!draft.skills.includes(s));

 const toggleSkill=skill=>setDraft(old=>({
  ...old,
  skills:old.skills.includes(skill)?old.skills.filter(s=>s!==skill):[...old.skills,skill]
 }));

 const saveProfile=e=>{
  e.preventDefault();
  setProfile(draft);
  window.dispatchEvent(new CustomEvent("hyra-toast",{detail:"Your Career Compass profile is saved."}));
 };

 return <div className="section-wrap page-content">
  <PageHeading
   eyebrow="YOUR SIGNATURE FEATURE"
   title={<>Meet your <span className="gradient-text">Career Compass.</span></>}
   subtitle="Turn a big career goal into small, practical steps. Your roadmap is a starting point—not a test you can fail."
   action={<span className="demo-chip"><Sparkles size={14}/> Personalised demo</span>}
  />

  <div className="compass-layout">
   <section className="panel profile-panel">
    <div className="panel-heading">
     <div><Eyebrow>01 / YOUR STARTING POINT</Eyebrow><h2>Tell us about you.</h2></div>
     <span className="panel-icon"><Target/></span>
    </div>

    <form onSubmit={saveProfile} className="form-stack">
     <label className="field-label">
      Your name
      <input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})} required placeholder="Your name"/>
     </label>

     <div className="form-two">
      <label className="field-label">
       Study year
       <select value={draft.year} onChange={e=>setDraft({...draft,year:e.target.value})}>
        {["1st year","2nd year","3rd year","4th year","Graduate"].map(x=><option key={x}>{x}</option>)}
       </select>
      </label>

      <label className="field-label">
       Learning time
       <select value={draft.hours} onChange={e=>setDraft({...draft,hours:e.target.value})}>
        {["2 hours/week","5 hours/week","8 hours/week","10+ hours/week"].map(x=><option key={x}>{x}</option>)}
       </select>
      </label>
     </div>

     <label className="field-label">
      Career direction
      <select value={draft.goal} onChange={e=>setDraft({...draft,goal:e.target.value})}>
       {goals.map(x=><option key={x}>{x}</option>)}
      </select>
     </label>

     <div className="field-label">
      Skills you already know
      <small className="field-hint">Select all that apply.</small>
      <div className="skill-picker">
       {skillOptions.map(skill=><button type="button" key={skill} onClick={()=>toggleSkill(skill)} className={`skill-option ${draft.skills.includes(skill)?"selected":""}`}>
        {draft.skills.includes(skill)&&<Check size={13}/>} {skill}
       </button>)}
      </div>
     </div>

     <button className="button button-primary full-button" type="submit">
      Save my starting point <ArrowRight size={16}/>
     </button>
    </form>
   </section>

   <div className="compass-right">
    <section className="panel readiness-panel">
     <div className="panel-heading">
      <div><Eyebrow>02 / YOUR SKILL GAP MAP</Eyebrow><h2>Your next skills, {draft.name||"future pro"}.</h2></div>
      <span className="panel-icon purple"><Sparkles/></span>
     </div>

     <p className="muted-copy">Based on your selected path: <strong>{draft.goal}</strong>. This is a learning guide, not a job qualification score.</p>

     <div className="skill-map">
      {recommended.map((skill,i)=>{
       const has=draft.skills.includes(skill);
       return <div className="skill-map-row" key={skill}>
        <span className={`skill-status ${has?"done":""}`}>{has?<Check size={14}/>:String(i+1).padStart(2,"0")}</span>
        <span><strong>{skill}</strong><small>{has?"Already in your profile":"Suggested skill to explore"}</small></span>
        <span className={`skill-state ${has?"state-done":"state-next"}`}>{has?"IN PROFILE":"NEXT UP"}</span>
       </div>;
      })}
     </div>

     <div className="gap-summary">
      <span><Sparkles size={17}/></span>
      <p>
       <strong>{missing.length?`${missing.length} skills to explore next`:"Great starting point!"}</strong>
       <small>{missing.length?`Start with ${missing.slice(0,2).join(" and ")}. You can learn one step at a time.`:"You have listed all the suggested skills for this path. Build projects to practise them."}</small>
      </p>
     </div>
    </section>

    <section className="panel roadmap-panel">
     <div className="panel-heading">
      <div><Eyebrow>03 / YOUR ROADMAP</Eyebrow><h2>One step at a time.</h2></div>
      <div className="roadmap-percent">{percent}%</div>
     </div>

     <div className="progress-track big"><span style={{width:`${percent}%`}}/></div>

     <div className="roadmap-summary">
      <span>{completed} of {roadmapTasks.length} steps complete</span>
      <button className="text-button" onClick={resetProgress}><RotateCcw size={13}/> Reset demo</button>
     </div>

     <div className="task-list">
      {roadmapTasks.map((task,i)=>{
       const done=completedTasks.includes(task.id);
       return <button className={`roadmap-task ${done?"task-done":""}`} key={task.id} onClick={()=>toggleTask(task.id)}>
        <span className="task-check">{done?<Check size={14}/>:<span>{String(i+1).padStart(2,"0")}</span>}</span>
        <span className="task-text">
         <small>{task.week}</small>
         <strong>{task.title}</strong>
         <span>{task.detail}</span>
        </span>
        <span className="task-type">{task.type}</span>
       </button>;
      })}
     </div>

     <div className="roadmap-foot">
      <span><Clock3 size={15}/> Suggested pace: {draft.hours}</span>
      <Link to="/projects" className="text-link">Explore projects <ArrowRight size={14}/></Link>
     </div>
    </section>
   </div>
  </div>

  <div className="info-banner">
   <BookOpen size={19}/>
   <div>
    <strong>Make the roadmap yours.</strong>
    <p>These are sample recommendations for the FEE prototype. Real career plans should be adjusted to each opportunity's requirements and your learning goals.</p>
   </div>
  </div>
 </div>;
}
