
import React from "react";
import { ArrowUpRight, Bookmark, Check, Clock3, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useHyra } from "../context/HyraContext";

export function Eyebrow({children}) {
 return <div className="eyebrow"><span className="eyebrow-dot"/>{children}</div>;
}

export function PageHeading({eyebrow,title,subtitle,action}) {
 return <div className="page-heading">
  <div>
   <Eyebrow>{eyebrow}</Eyebrow>
   <h1>{title}</h1>
   {subtitle&&<p>{subtitle}</p>}
  </div>
  {action}
 </div>;
}

export function OpportunityCard({job}) {
 const {savedIds,toggleSaved,addApplication,profile}=useHyra();
 const saved=savedIds.includes(job.id);
 const have=job.skills.filter(s=>(profile.skills||[]).some(m=>m.toLowerCase()===s.toLowerCase())).length;
 const match=Math.round(have/job.skills.length*100);

 return <article className="opportunity-card">
  <div className="job-top">
   <div className="company-avatar">{job.company[0]}</div>
   <button className={`bookmark-button ${saved?"saved":""}`} onClick={()=>toggleSaved(job.id)} aria-label={saved?"Remove saved opportunity":"Save opportunity"}>
    <Bookmark size={17} fill={saved?"currentColor":"none"}/>
   </button>
  </div>

  <h3>{job.title}</h3>
  <p className="company-name">{job.company} {job.verified&&<ShieldCheck size={13} className="verified-icon"/>}</p>

  <div className="job-tags">
   <span>{job.category}</span>
   <span>{job.mode}</span>
   <span>{job.level}</span>
  </div>

  <p className="job-description">{job.description}</p>

  <div className="job-meta">
   <span><Clock3 size={14}/>{job.duration}</span>
   <span><MapPin size={14}/>{job.mode}</span>
  </div>

  <div className="match-line">
   <div className="match-copy">
    <span>Skill overlap</span>
    <strong>{match}%</strong>
   </div>
   <div className="progress-track"><span style={{width:`${match}%`}}/></div>
   <small>{have} of {job.skills.length} listed skills match your profile</small>
  </div>

  <div className="job-bottom">
   <div>
    <strong>{job.stipend}</strong>
    <small>Illustrative sample listing</small>
   </div>
   <Link className="circle-arrow" to={`/explore?job=${job.id}`} aria-label={`View ${job.title}`}>
    <ArrowUpRight size={18}/>
   </Link>
  </div>

  <button className="button button-secondary full-button" onClick={()=>{
   addApplication(job.id);
   window.dispatchEvent(new CustomEvent("hyra-toast",{detail:"Added to your application tracker."}));
  }}>
   <Check size={15}/> Add to tracker
  </button>
 </article>;
}

export function EmptyState({title,text,to,linkText}) {
 return <div className="empty-state">
  <span className="empty-icon"><Sparkles/></span>
  <h3>{title}</h3>
  <p>{text}</p>
  {to&&<Link className="button button-primary" to={to}>{linkText||"Explore"} <ArrowUpRight size={16}/></Link>}
 </div>;
}
