import {useState as useFooterState,useEffect as useFooterEffect} from "react"
import {useState} from 'react'
import './HBHome.css'

const work=[
 {name:'AquaMotion AI',type:'AI & sport',copy:'Review a swim stroke frame by frame and compare training sessions.',url:'https://aquamotion.ai.studio/',action:'Visit site',pic:0},
 {name:'AL-AROVIAN',type:'Brand & web',copy:'An online perfume collection built around the character of each fragrance.',url:'https://al-arovian-in.lovable.app/',action:'Visit site',pic:1},
 {name:'Gahana Puzzle',type:'Web game',copy:'Spot the pattern and solve your way through 20 levels.',url:'https://gahana-puzzle.netlify.app/',action:'Play game',pic:4}
]
function FooterInstagram(){
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="hfSocialIcon"><defs><linearGradient id="hbFooterIg" x1="1" y1="23" x2="23" y2="1" gradientUnits="userSpaceOnUse"><stop stopColor="#FCA311"/><stop offset=".48" stopColor="#E1306C"/><stop offset="1" stopColor="#833AB4"/></linearGradient></defs><rect x="2.5" y="2.5" width="19" height="19" rx="5.2" stroke="url(#hbFooterIg)" strokeWidth="2.5"/><circle cx="12" cy="12" r="4.25" stroke="url(#hbFooterIg)" strokeWidth="2.3"/><circle cx="17.7" cy="6.5" r="1.25" fill="#E1306C"/></svg>
}
function FooterLinkedIn(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="2" fill="#0A66C2"/><circle cx="6" cy="6" r="1.85" fill="white"/><path fill="white" d="M4.4 9h3.2v11H4.4Zm5.4 0H13v1.5c1.5-2.6 7-2.8 7 2.9V20h-3.3v-5.9c0-3.1-3.6-3-3.6.1V20H9.8Z"/></svg>}
function FooterGitHub(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z"/></svg>}
export function HBSignature(){
const [active,setActive]=useFooterState(window.location.hash || "#home");
useFooterEffect(()=>{
  const update=()=>setActive(window.location.hash || "#home");
  window.addEventListener("hashchange",update);
  return ()=>window.removeEventListener("hashchange",update);
},[]);

 return <div className="hbFinalSignature">
  <div className="hfMain">
   <div className="hfBrand">
    <a className="hfMark" href="#home" aria-label="Hamza Baksh home" onClick={()=>window.scrollTo(0,0)}><img className="hfLogoPortrait" src="/images/Branding/hb-logo.png" alt="" draggable={false}/></a>
    <div><strong>Hamza Baksh</strong><p>Developer &amp; Visual Creator</p></div>
   </div>
   <nav className="hfNav hfExplore" aria-label="Footer navigation"><h3>— <u>Explore</u></h3><a href="#home" aria-current={active === "#home" ? "page" : undefined}><span>Home</span><span aria-hidden="true">{active === "#home" ? "●" : "↗"}</span></a><a href="#development" aria-current={active === "#development" ? "page" : undefined}><span>Projects</span><span aria-hidden="true">{active === "#development" ? "●" : "↗"}</span></a><a href="#about" aria-current={active === "#about" ? "page" : undefined}><span>About me</span><span aria-hidden="true">{active === "#about" ? "●" : "↗"}</span></a>
    <a href="#beyond-work" aria-current={active === "#about" ? "page" : undefined}><span>Beyond Work</span><span aria-hidden="true">{active === "#about" ? "●" : "↗"}</span></a><a href="#contact" aria-current={active === "#contact" ? "page" : undefined}><span>Contact</span><span aria-hidden="true">{active === "#contact" ? "●" : "↗"}</span></a></nav>
   <nav className="hfNav hfSocial" aria-label="Social profiles">
    <h3>Connect</h3>
    <a href="https://www.instagram.com/hamza__baksh/" target="_blank" rel="noopener noreferrer"><FooterInstagram/><span>Instagram</span><span aria-hidden="true">↗</span></a>
    <a data-hb-connect="whatsapp" href="https://wa.me/918435400253" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="#25D366"><path d="M12 1a11 11 0 0 0-9.5 16.55L1 23l5.6-1.45A11 11 0 1 0 12 1Z"/><path fill="white" d="M8.1 5.8c-.7-.1-1.4.5-1.6 1.4-.5 2.1 1.3 5.3 3.7 7.2 2.2 1.8 5.5 3 7 1.5.6-.6.9-1.4.6-2-.1-.2-2.6-1.4-2.9-1.4-.4 0-1 1.1-1.3 1.2-.8.5-4-2.3-4.1-3.2 0-.4 1-1 1-1.4 0-.4-1.2-3-1.4-3.2-.3-.1-.7-.1-1-.1Z"/></svg><span>WhatsApp</span><span aria-hidden="true">&#8599;</span></a>
    <a data-hb-connect="email" href="mailto:hamzabaksh99@gmail.com"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#EA4335" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3.5 6 8.5 7 8.5-7"/></svg><span>Email</span><span aria-hidden="true">&#8599;</span></a>
    <a href="https://www.linkedin.com/in/md-hamza-baksh/" target="_blank" rel="noopener noreferrer"><FooterLinkedIn/><span>LinkedIn</span><span aria-hidden="true">↗</span></a>
    <a href="https://github.com/hamzabaksh" target="_blank" rel="noopener noreferrer"><FooterGitHub/><span>GitHub</span><span aria-hidden="true">↗</span></a>
   </nav>
  </div>
  <div className="hfBottom">
   <small>© {new Date().getFullYear()} Hamza Baksh.<span className="hfRights"> All rights reserved.</span></small>
   <button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}>Back to top <b aria-hidden="true">↑</b></button>
  </div>
 </div>
}
export default function HBHome(){
 const [active,pick]=useState(0)
 const item=work[active]
 return <div className="hbExtra">
  <section className="hxBio" aria-label="About Hamza">
   <div><span className="hxTag">Behind the work</span><h2>Hi, I’m <em>Hamza.</em></h2></div>
   <div><p>I’m a computer science student from Burhanpur, now based in Bhopal. I study AI and data science, design interfaces and capture the streets around me through photos and short films.</p>
   <a className="hxLink" href="#about">More about me ↗</a></div>
  </section>
  <section className="hxShow" aria-label="Featured projects">
   <div className="hxHeading"><h2>Selected <em>projects</em></h2><a className="hxLink" href="#development">All projects ↗</a></div>
   <div className="hxSplit">
    <div className="hxList">{work.map((w,i)=><button type="button" key={w.name} aria-pressed={i===active} onClick={()=>pick(i)}><small>0{i+1}</small><span>{w.name}</span><b aria-hidden="true">{active===i?'↘':'→'}</b></button>)}</div>
    <div className="hxPreview" aria-live="polite">
     <a className={'hxCover hxArt'+item.pic} href={item.url} target="_blank" rel="noreferrer" aria-label={item.action+' — '+item.name}><span/></a>
     <div className="hxInfo"><div><small>{item.type}</small><p>{item.copy}</p></div><a className="hxLink" href={item.url} target="_blank" rel="noreferrer">{item.action} ↗</a></div>
    </div>
   </div>
  </section>
  <footer className="hxFoot hbFinalFoot">
 <div className="hfActions">
  <a className="hfCard hfTalk" href="#contact" onClick={()=>window.scrollTo(0,0)}>
   <div className="hfCardText"><strong>Let’s <em>talk.</em></strong><p>Have a project in mind?</p></div>
   <b className="hfArrow" aria-hidden="true">↗</b>
  </a>
  <a className="hfCard hfBeyond" href="#beyond-work" onClick={()=>window.scrollTo(0,0)}>
   <div className="hfCardText"><strong>Beyond <em>work.</em></strong><p>Travel, photos &amp; moments</p></div>
   <b className="hfArrow" aria-hidden="true">↗</b>
  </a>
 </div>
 <HBSignature/>
</footer>

 </div>
}
