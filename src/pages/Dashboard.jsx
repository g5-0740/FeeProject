
import React, {useMemo} from "react";
import {ArrowUpRight,Bookmark,BriefcaseBusiness,CheckCircle2,Clock3,Compass,FolderKanban,RefreshCw,Sparkles} from "lucide-react";
import {Link} from "react-router-dom";
import {opportunities,projects,roadmapTasks} from "../data";
import {useHyra} from "../context/HyraContext";
import {PageHeading,Eyebrow,EmptyState} from "../components/UI";

const statuses=["Planning to apply","Applied","Interview","Selected","Rejected"];

export default function Dashboard(){
 const {profile,savedIds,completedTasks,applications,updateApplication,projectProgress,resetProgress}=useHyra();
 const saved=opportunities.filter(j=>savedIds.includes(j.id));
 const doneProjects=projects.filter(p=>(projectProgress[p.id]||[]).length===p.tasks.length).length;
 const percent=Math.round(completedTasks.length/roadmapTasks.length*100);
 const applicationRows=useMemo(()=>applications.map(a=>({...a,job:opportunities.find(j=>j.id===a.id)})).filter(a=>a.job),[applications]);

 return <div className="section-wrap page-content">
  <PageHeading eyebrow="YOUR PERSONAL SPACE" title={<>Good to see you, <span className="gradient-text">{profile.name||"there"}.</span></>} subtitle="Your career progress, saved opportunities, and next steps—all in one place." action={<button className="button button-secondary" onClick={()=>{resetProgress();window.dispatchEvent(new CustomEvent("hyra-toast",{detail:"Demo progress reset."}));}}><RefreshCw size={15}/> Reset demo</button>}/>
  <div className="dashboard-welcome panel">
   <div>
    <span className="welcome-chip"><Sparkles size={13}/> YOUR JOURNEY, YOUR PACE</span>
    <h2>Every small step is <span className="gradient-text">progress.</span></h2>
    <p>Your current direction is <strong>{profile.goal}</strong>. Keep learning, building, and collecting proof of what you can do.</p>
    <Link to="/compass" className="button button-primary">Continue my roadmap <ArrowUpRight size={16}/></Link>
   </div>
   <div className="welcome-progress">
    <div className="progress-ring" style={{"--progress":`${percent*3.6}deg`}}>
     <div><strong>{percent}%</strong><small>ROADMAP</small></div>
    </div>
    <span>{completedTasks.length} of {roadmapTasks.length} tasks completed</span>
   </div>
  </div>
  <div className="metric-grid">
   <article className="metric-card"><span className="metric-icon purple"><Bookmark/></span><small>SAVED OPPORTUNITIES</small><strong>{savedIds.length}</strong><span>Roles to revisit</span></article>
   <article className="metric-card"><span className="metric-icon mint"><BriefcaseBusiness/></span><small>APPLICATIONS TRACKED</small><strong>{applications.length}</strong><span>Keep your status updated</span></article>
   <article className="metric-card"><span className="metric-icon blue"><FolderKanban/></span><small>PROJECTS COMPLETED</small><strong>{doneProjects}</strong><span>Show your work</span></article>
   <article className="metric-card"><span className="metric-icon orange"><Compass/></span><small>ROADMAP TASKS</small><strong>{completedTasks.length}/{roadmapTasks.length}</strong><span>One step at a time</span></article>
  </div>
  <div className="dashboard-columns">
   <section className="panel dashboard-panel">
    <div className="panel-heading">
     <div><Eyebrow>KEEP AN EYE ON THESE</Eyebrow><h2>Application tracker</h2></div>
     <span className="panel-icon"><BriefcaseBusiness/></span>
    </div>
    {applicationRows.length?<div className="application-list">
     {applicationRows.map(({id,job,status,date})=><div className="application-row" key={id}>
      <span className="company-avatar">{job.company[0]}</span>
      <div className="application-info"><strong>{job.title}</strong><small>{job.company} · Added {date}</small></div>
      <select aria-label={`Status for ${job.title}`} value={status} onChange={e=>updateApplication(id,e.target.value)}>
       {statuses.map(s=><option key={s}>{s}</option>)}
      </select>
     </div>)}
    </div>:<EmptyState title="No applications tracked yet" text="Add opportunities here as you plan or submit applications." to="/explore" linkText="Explore opportunities"/>}
    <Link className="text-link" to="/explore">Find more opportunities <ArrowUpRight size={15}/></Link>
   </section>
   <section className="panel dashboard-panel">
    <div className="panel-heading">
     <div><Eyebrow>YOUR BOOKMARKS</Eyebrow><h2>Saved opportunities</h2></div>
     <span className="panel-icon purple"><Bookmark/></span>
    </div>
    {saved.length?<div className="saved-list">
     {saved.map(job=><Link to={`/explore?job=${job.id}`} className="saved-row" key={job.id}>
      <span className="company-avatar">{job.company[0]}</span>
      <span><strong>{job.title}</strong><small>{job.company} · {job.mode}</small></span>
      <ArrowUpRight size={16}/>
     </Link>)}
    </div>:<EmptyState title="Nothing saved yet" text="Bookmark opportunities you want to explore later." to="/explore"/>}
    <Link className="text-link" to="/explore">Explore opportunities <ArrowUpRight size={15}/></Link>
   </section>
  </div>
  <div className="next-step-banner">
   <div className="next-step-icon"><Clock3/></div>
   <div><Eyebrow>YOUR NEXT SMALL WIN</Eyebrow><h3>Build a project that demonstrates a skill.</h3><p>Projects make your learning easier to explain in a resume or interview.</p></div>
   <Link className="button button-primary" to="/projects">Open Project Lab <ArrowUpRight size={15}/></Link>
  </div>
  <p className="fine-print"><CheckCircle2 size={14}/> This prototype stores demo progress in your browser on this device. It is not a real account system.</p>
 </div>;
}
