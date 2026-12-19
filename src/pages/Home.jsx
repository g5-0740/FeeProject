
import React from "react";
import {ArrowRight,ArrowUpRight,Check,Compass,GraduationCap,MoveUpRight,Sparkles,Target,Zap} from "lucide-react";
import {Link} from "react-router-dom";
import {opportunities} from "../data";
import {useHyra} from "../context/HyraContext";
import {OpportunityCard,Eyebrow} from "../components/UI";

const steps=[
 {number:"01",icon:Target,title:"Find your direction",text:"Choose a career path and understand what you already bring to the table."},
 {number:"02",icon:Zap,title:"Build what is missing",text:"Turn skill gaps into small, practical projects you can actually finish."},
 {number:"03",icon:GraduationCap,title:"Apply with confidence",text:"Explore suitable opportunities and keep your applications organised."}
];

export default function Home(){
 const {completedTasks,savedIds,profile}=useHyra();

 return <div>
  <section className="hero section-wrap">
   <div className="hero-copy">
    <div className="hero-pill"><span className="live-dot"/> YOUR FIRST INTERNSHIP, MADE LESS CONFUSING</div>
    <h1>Your first internship<br/>starts <span className="gradient-text">with a plan.</span></h1>
    <p className="hero-subtitle">Not sure where to start? HYRA turns your skills, goals, and small wins into a clear next step toward your first opportunity.</p>
    <div className="hero-actions">
     <Link className="button button-primary button-large" to="/compass">Build my career roadmap <ArrowRight size={17}/></Link>
     <Link className="button button-ghost button-large" to="/explore">Explore internships <ArrowUpRight size={17}/></Link>
    </div>
    <div className="hero-proof">
     <div className="proof-avatars"><span>H</span><span>Y</span><span>R</span></div>
     <p><strong>Made for beginners.</strong><br/>Progress over perfection.</p>
    </div>
   </div>

   <div className="hero-visual">
    <div className="visual-glow"/>
    <div className="compass-card">
     <div className="mini-card-head">
      <span className="mini-icon"><Compass size={18}/></span>
      <div><strong>Your Career Compass</strong><small>PERSONAL ROADMAP</small></div>
      <span className="status-chip">IN PROGRESS</span>
     </div>
     <div className="roadmap-visual">
      <div className="road-step complete"><span><Check size={14}/></span><div><strong>Choose a direction</strong><small>Goal selected</small></div><b>DONE</b></div>
      <div className="road-connector"/>
      <div className="road-step current"><span>02</span><div><strong>Build your skill set</strong><small>Practice one thing at a time</small></div><b>NOW</b></div>
      <div className="road-connector"/>
      <div className="road-step"><span>03</span><div><strong>Show what you can do</strong><small>Projects + portfolio</small></div></div>
      <div className="road-connector"/>
      <div className="road-step"><span>04</span><div><strong>Apply with a plan</strong><small>Find a suitable opportunity</small></div></div>
     </div>
     <div className="compass-card-foot">
      <div><span className="foot-spark"><Sparkles size={15}/></span><span><strong>Small steps count.</strong><small>Build momentum at your pace.</small></span></div>
      <span className="foot-arrow"><ArrowUpRight size={18}/></span>
     </div>
    </div>
    <div className="float-note note-one"><span className="float-check"><Check size={13}/></span><span><strong>Project added</strong><small>Your progress, saved</small></span></div>
    <div className="float-note note-two"><span className="float-star"><Sparkles size={16}/></span><span><strong>Made for you</strong><small>Beginner-friendly steps</small></span></div>
   </div>
  </section>

  <section className="trust-strip section-wrap">
   <div><span className="trust-number">01</span><span><strong>Start where you are</strong><small>No experience required to begin.</small></span></div>
   <div><span className="trust-number">02</span><span><strong>Know your next step</strong><small>Clear tasks, not vague advice.</small></span></div>
   <div><span className="trust-number">03</span><span><strong>Show your progress</strong><small>Skills become projects and proof.</small></span></div>
  </section>

  <section className="section-wrap section-block">
   <div className="section-heading-row">
    <div>
     <Eyebrow>THE HYRA METHOD</Eyebrow>
     <h2>From “where do I start?”<br/><span className="muted-heading">to “here's my next step.”</span></h2>
    </div>
    <Link className="text-link" to="/compass">Explore Career Compass <ArrowUpRight size={16}/></Link>
   </div>
   <div className="steps-grid">
    {steps.map(({number,icon:Icon,title,text})=><article className="step-card" key={number}>
     <div className="step-card-top"><span className="step-icon"><Icon size={20}/></span><span className="step-number">{number}</span></div>
     <h3>{title}</h3>
     <p>{text}</p>
     <div className="step-bottom"><span>THE NEXT SMALL WIN</span><ArrowUpRight size={16}/></div>
    </article>)}
   </div>
  </section>

  <section className="section-wrap section-block featured-section">
   <div className="section-heading-row">
    <div>
     <Eyebrow>HAND-PICKED FOR YOUR NEXT STEP</Eyebrow>
     <h2>Opportunities to <span className="gradient-text">explore.</span></h2>
     <p className="section-description">Sample listings to help you explore the experience. Always check the original listing before applying.</p>
    </div>
    <Link className="button button-secondary" to="/explore">See all opportunities <ArrowRight size={16}/></Link>
   </div>
   <div className="opportunity-grid">
    {opportunities.slice(0,3).map(job=><OpportunityCard key={job.id} job={job}/>)}
   </div>
  </section>

  <section className="section-wrap final-cta">
   <div className="cta-orb"><Sparkles size={25}/></div>
   <div>
    <Eyebrow>YOUR NEXT CHAPTER</Eyebrow>
    <h2>You don't need it all figured out.</h2>
    <p>You just need a useful next step. Let's find yours.</p>
   </div>
   <Link className="button button-primary button-large" to="/compass">Start my roadmap <MoveUpRight size={17}/></Link>
  </section>

  <div className="home-stats section-wrap">
   <span><strong>{completedTasks.length}</strong> roadmap tasks completed</span>
   <span><strong>{savedIds.length}</strong> opportunities saved</span>
   <span><strong>{profile.goal}</strong> current direction</span>
  </div>
 </div>;
}
