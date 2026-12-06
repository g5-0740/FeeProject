
import React, {useMemo,useState} from "react";
import {Search,SlidersHorizontal,X,ArrowUpRight,ShieldCheck,CircleHelp,CheckCircle2,AlertCircle} from "lucide-react";
import {useSearchParams} from "react-router-dom";
import {opportunities} from "../data";
import {useHyra} from "../context/HyraContext";
import {OpportunityCard,PageHeading,EmptyState} from "../components/UI";

export default function Explore(){
 const [params]=useSearchParams();
 const [search,setSearch]=useState("");
 const [category,setCategory]=useState("All");
 const [mode,setMode]=useState("All");
 const [beginner,setBeginner]=useState(false);
 const [selected,setSelected]=useState(null);

 const {profile,addApplication}=useHyra();
 const jobId=Number(params.get("job"));
 const categories=["All",...new Set(opportunities.map(j=>j.category))];

 const filtered=useMemo(()=>opportunities.filter(job=>
  `${job.title} ${job.company} ${job.skills.join(" ")}`.toLowerCase().includes(search.toLowerCase())&&
  (category==="All"||job.category===category)&&
  (mode==="All"||job.mode===mode)&&
  (!beginner||job.level==="Beginner friendly")
 ),[search,category,mode,beginner]);

 const activeJob=selected||opportunities.find(j=>j.id===jobId);

 const checkEligibility=job=>{
  const yr=Number((profile.year||"").match(/\d+/)?.[0]||1);
  const req=Number((job.year||"").match(/\d+/)?.[0]||1);
  const yearOk=job.year==="Any year"||yr>=req;
  const missing=job.skills.filter(s=>
   !(profile.skills||[]).some(m=>m.toLowerCase()===s.toLowerCase())
  );
  return {yearOk,missing};
 };

 return <div className="section-wrap page-content">
  <PageHeading
   eyebrow="OPPORTUNITY DISCOVERY"
   title={<>Find a next step that <span className="gradient-text">fits you.</span></>}
   subtitle="Explore sample roles, compare listed skills, and check the requirements before you apply."
  />

  <div className="explore-toolbar">
   <label className="search-box">
    <Search size={18}/>
    <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search roles, companies, or skills..."/>
    <kbd>CTRL K</kbd>
   </label>

   <label className="select-control">
    <SlidersHorizontal size={16}/>
    <select value={category} onChange={e=>setCategory(e.target.value)}>
     {categories.map(c=><option key={c}>{c}</option>)}
    </select>
   </label>

   <select className="select-control mode-select" value={mode} onChange={e=>setMode(e.target.value)}>
    {["All","Remote","Hybrid","On-site"].map(m=><option key={m} value={m}>{m==="All"?"All work modes":m}</option>)}
   </select>

   <label className="checkbox-filter">
    <input type="checkbox" checked={beginner} onChange={e=>setBeginner(e.target.checked)}/>
    Beginner-friendly
   </label>
  </div>

  <div className="results-bar">
   <span><strong>{filtered.length}</strong> opportunities to explore</span>
   <span className="sample-note"><CircleHelp size={14}/> Demo data — not live vacancies</span>
  </div>

  {filtered.length?
   <div className="opportunity-grid">
    {filtered.map(job=><OpportunityCard key={job.id} job={job}/>)}
   </div>
   :
   <EmptyState title="No matches yet" text="Try a different search or remove one of your filters."/>
  }

  {activeJob&&
   <div className="modal-backdrop" onClick={()=>{
    if(jobId)window.history.replaceState(null,"","/explore");
    setSelected(null);
   }}>
    <section className="detail-modal" onClick={e=>e.stopPropagation()}>
     <button className="modal-close icon-button" onClick={()=>{
      if(jobId)window.history.replaceState(null,"","/explore");
      setSelected(null);
     }}>
      <X/>
     </button>

     <div className="modal-company">
      <span className="company-avatar">{activeJob.company[0]}</span>
      <span>
       <span className="eyebrow">{activeJob.company}</span>
       <h2>{activeJob.title}</h2>
      </span>
     </div>

     <p>{activeJob.description}</p>

     <div className="detail-grid">
      <div><small>STIPEND</small><strong>{activeJob.stipend}</strong></div>
      <div><small>DURATION</small><strong>{activeJob.duration}</strong></div>
      <div><small>WORK MODE</small><strong>{activeJob.mode}</strong></div>
      <div><small>ELIGIBILITY</small><strong>{activeJob.year}</strong></div>
     </div>

     <h3>Skills mentioned</h3>
     <div className="skill-tags">
      {activeJob.skills.map(s=><span key={s}>{s}</span>)}
     </div>

     <div className={`eligibility-result ${checkEligibility(activeJob).yearOk?"eligible":"review"}`}>
      {checkEligibility(activeJob).yearOk?<CheckCircle2/>:<AlertCircle/>}
      <div>
       <strong>{checkEligibility(activeJob).yearOk?"Year requirement appears to fit":"Check the year requirement"}</strong>
       <p>
        {checkEligibility(activeJob).missing.length?
         `Skills not listed in your profile: ${checkEligibility(activeJob).missing.join(", ")}. This does not automatically make you ineligible.`
         :
         "Your profile includes all skills listed in this sample listing."
        }
       </p>
      </div>
     </div>

     <div className="modal-actions">
      <button className="button button-primary" onClick={()=>{
       addApplication(activeJob.id);
       setSelected(null);
       window.dispatchEvent(new CustomEvent("hyra-toast",{detail:"Added to your application tracker."}));
      }}>
       Add to tracker <ArrowUpRight size={16}/>
      </button>

      <a className="button button-secondary" href={activeJob.applyUrl} target="_blank" rel="noreferrer">
       Demo apply link <ArrowUpRight size={16}/>
      </a>
     </div>

     <p className="fine-print">
      <ShieldCheck size={13}/> {activeJob.verified?"Sample marked as reviewed for this demo":"Not verified in this demo"}. External links are placeholders.
     </p>
    </section>
   </div>
  }
 </div>;
}
