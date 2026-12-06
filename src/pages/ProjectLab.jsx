
import React, {useState} from "react";
import {ArrowUpRight,Check,Clock3,Code2,FolderKanban,Sparkles} from "lucide-react";
import {projects} from "../data";
import {useHyra} from "../context/HyraContext";
import {PageHeading,Eyebrow} from "../components/UI";

export default function ProjectLab(){
 const {projectProgress,toggleProjectTask}=useHyra();
 const [filter,setFilter]=useState("All");

 const visible=projects.filter(p=>filter==="All"||p.tag===filter);

 return <div className="section-wrap page-content">
  <PageHeading
   eyebrow="SKILL-TO-PROJECT BRIDGE"
   title={<>Turn skills into <span className="gradient-text">proof.</span></>}
   subtitle="Small portfolio projects help you practise skills and show what you can do. Pick one and track your progress."
  />

  <div className="project-intro panel">
   <div className="project-intro-icon"><FolderKanban/></div>
   <div>
    <Eyebrow>THE PROJECT LAB</Eyebrow>
    <h2>Build something you can talk about.</h2>
    <p>Choose a project, work through its checklist, then add your own repository or demo link to your portfolio.</p>
   </div>
   <span className="demo-chip"><Sparkles size={14}/> Practical learning</span>
  </div>

  <div className="filter-pills">
   {["All",...new Set(projects.map(p=>p.tag))].map(tag=>
    <button key={tag} className={`filter-pill ${filter===tag?"active":""}`} onClick={()=>setFilter(tag)}>
     {tag}
    </button>
   )}
  </div>

  <div className="project-grid">
   {visible.map(project=>{
    const done=projectProgress[project.id]||[];
    const percent=Math.round(done.length/project.tasks.length*100);

    return <article className="project-card" key={project.id}>
     <div className="project-card-top">
      <span className="project-symbol"><Code2/></span>
      <span className="project-level">{project.level}</span>
     </div>

     <div className="project-tags">
      <span>{project.tag}</span>
      <span><Clock3 size={12}/>{project.time}</span>
     </div>

     <h2>{project.title}</h2>
     <p>{project.description}</p>

     <div className="skill-tags">
      {project.skills.map(s=><span key={s}>{s}</span>)}
     </div>

     <div className="project-progress-copy">
      <span>Project checklist</span>
      <strong>{done.length}/{project.tasks.length}</strong>
     </div>

     <div className="progress-track">
      <span style={{width:`${percent}%`}}/>
     </div>

     <div className="project-task-list">
      {project.tasks.map(task=>
       <button key={task} className={`project-task ${done.includes(task)?"done":""}`} onClick={()=>toggleProjectTask(project.id,task)}>
        <span>{done.includes(task)?<Check size={13}/>:null}</span>
        {task}
       </button>
      )}
     </div>

     <div className="project-completion">
      {percent===100?
       <><Check size={15}/> Project checklist complete — add your repo link to your resume.</>
       :
       <><span>{percent}% complete</span><span>Keep going, one task at a time.</span></>
      }
     </div>
    </article>;
   })}
  </div>
 </div>;
}
