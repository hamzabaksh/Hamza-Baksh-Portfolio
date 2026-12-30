import {hb} from './content'
import {useState as useFooterState,useEffect as useFooterEffect} from "react"
import {useState} from 'react'
import './HBHome.css'

const work=[
 {name:hb("addc91e4f5d01247","AquaMotion AI"),type:'AI & sport',copy:hb("04ca4bf3415a6c89","Review a swim stroke frame by frame and compare training sessions."),url:hb("c9fa2e98493f13bb","https://aquamotion.ai.studio/"),action:'Visit site',pic:0},
 {name:hb("be450aaec41eaf9a","AL-AROVIAN"),type:'Brand & web',copy:hb("cc36cec0f8fad873","An online perfume collection built around the character of each fragrance."),url:hb("f43a363aaa7ac234","https://al-arovian-in.lovable.app/"),action:'Visit site',pic:1},
 {name:hb("661768468db07033","Gahana Puzzle"),type:'Web game',copy:hb("01365b5436dbc932","Spot the pattern and solve your way through 20 levels."),url:hb("c22ece309fe2d942","https://gahana-puzzle.netlify.app/"),action:'Play game',pic:4}
]
function FooterInstagram(){
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="hfSocialIcon"><defs><linearGradient id="hbFooterIg" x1="1" y1="23" x2="23" y2="1" gradientUnits="userSpaceOnUse"><stop stopColor="#FCA311"/><stop offset=".48" stopColor="#E1306C"/><stop offset="1" stopColor="#833AB4"/></linearGradient></defs><rect x="2.5" y="2.5" width="19" height="19" rx="5.2" stroke="url(#hbFooterIg)" strokeWidth="2.5"/><circle cx="12" cy="12" r="4.25" stroke="url(#hbFooterIg)" strokeWidth="2.3"/><circle cx="17.7" cy="6.5" r="1.25" fill="#E1306C"/></svg>
}
function FooterLinkedIn(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="2" fill="#0A66C2"/><circle cx="6" cy="6" r="1.85" fill="white"/><path fill="white" d="M4.4 9h3.2v11H4.4Zm5.4 0H13v1.5c1.5-2.6 7-2.8 7 2.9V20h-3.3v-5.9c0-3.1-3.6-3-3.6.1V20H9.8Z"/></svg>}
function FooterGitHub(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z"/></svg>}
import {useRef as useFooterRef} from 'react'
function FooterName({name}:{name:string}){
 const taps=useFooterRef({count:0,last:0})
 function press(){
  if(window!==window.top)return
  const now=performance.now()
  const t=taps.current
  t.count=now-t.last>5000?1:t.count+1
  t.last=now
  if(t.count===5){
   t.count=0
   window.location.assign('/admin')
  }
 }
 return <button type="button" onClick={press} style={{all:'unset',display:'inline',cursor:'pointer',touchAction:'manipulation',userSelect:'none',WebkitUserSelect:'none',outline:'revert'}}>{name}</button>
}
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
    <a className="hfMark" href="#home" aria-label="Hamza Baksh home" onClick={()=>window.scrollTo(0,0)}><img className="hfLogoPortrait" src={hb("d0ebcc6903349401","/images/Branding/hb-logo.png")} alt="" draggable={false}/></a>
    <div><strong><FooterName name={hb("cab2e3c9205eb000","Hamza Baksh")}/></strong><p>{hb("fd1b9c159b54b000","Developer & Visual Creator")}</p></div>
   </div>
   <nav className="hfNav hfExplore" aria-label="Footer navigation"><h3>— <u>{hb("f59af319d7103b37","Explore")}</u></h3><a href="#home" aria-current={active === "#home" ? "page" : undefined}><span>{hb("3a3cac76507caf3f","Home")}</span><span aria-hidden="true">{active === "#home" ? "●" : "↗"}</span></a><a href="#development" aria-current={active === "#development" ? "page" : undefined}><span>{hb("322454b89693d6fb","Projects")}</span><span aria-hidden="true">{active === "#development" ? "●" : "↗"}</span></a><a href="#about" aria-current={active === "#about" ? "page" : undefined}><span>{hb("4276ccfbb356d0b2","About me")}</span><span aria-hidden="true">{active === "#about" ? "●" : "↗"}</span></a>
    <a href="#beyond-work" aria-current={active === "#about" ? "page" : undefined}><span>{hb("e39dcf6947dad5ab","Beyond Work")}</span><span aria-hidden="true">{active === "#about" ? "●" : "↗"}</span></a><a href="#contact" aria-current={active === "#contact" ? "page" : undefined}><span>{hb("d9fce18d486fe4ce","Contact")}</span><span aria-hidden="true">{active === "#contact" ? "●" : "↗"}</span></a></nav>
   <nav className="hfNav hfSocial" aria-label="Social profiles">
    <h3>{hb("a4cdf7cc719ed8e5","Connect")}</h3>
    <a href={hb("4a29ffe48b7671e7","https://www.instagram.com/hamza__baksh/")} target="_blank" rel="noopener noreferrer"><FooterInstagram/><span>{hb("d3844fa3fcc43cd9","Instagram")}</span><span aria-hidden="true">↗</span></a>
    <a data-hb-connect="whatsapp" href={hb("6337d89e3a00b270","https://wa.me/918435400253")} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="#25D366"><path d="M12 1a11 11 0 0 0-9.5 16.55L1 23l5.6-1.45A11 11 0 1 0 12 1Z"/><path fill="white" d="M8.1 5.8c-.7-.1-1.4.5-1.6 1.4-.5 2.1 1.3 5.3 3.7 7.2 2.2 1.8 5.5 3 7 1.5.6-.6.9-1.4.6-2-.1-.2-2.6-1.4-2.9-1.4-.4 0-1 1.1-1.3 1.2-.8.5-4-2.3-4.1-3.2 0-.4 1-1 1-1.4 0-.4-1.2-3-1.4-3.2-.3-.1-.7-.1-1-.1Z"/></svg><span>{hb("8045a85e279a16f6","WhatsApp")}</span><span aria-hidden="true">&#8599;</span></a>
    <a data-hb-connect="email" href="mailto:hamzabaksh99@gmail.com"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#EA4335" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3.5 6 8.5 7 8.5-7"/></svg><span>{hb("3c9fff33c731f2b2","Email")}</span><span aria-hidden="true">&#8599;</span></a>
    <a href={hb("c62db1e912eb5832","https://www.linkedin.com/in/md-hamza-baksh/")} target="_blank" rel="noopener noreferrer"><FooterLinkedIn/><span>{hb("a0ca1d4c0371c15a","LinkedIn")}</span><span aria-hidden="true">↗</span></a>
    <a href={hb("415f20e5cbe93769","https://github.com/hamzabaksh")} target="_blank" rel="noopener noreferrer"><FooterGitHub/><span>{hb("ce444645b1149c9f","GitHub")}</span><span aria-hidden="true">↗</span></a>
   </nav>
  </div>
  <div className="hfBottom">
   <small>© {new Date().getFullYear()} <FooterName name={hb("7bcf836d70d544d8","Hamza Baksh.")}/><span className="hfRights"> {hb("f2292acb07d6c52c","All rights reserved.")}</span></small>
   <button type="button" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}>{hb("b12191237dc29d33","Back to top")} <b aria-hidden="true">↑</b></button>
  </div>
 </div>
}
export default function HBHome(){
 const [active,pick]=useState(0)
 const item=work[active]
 return <div className="hbExtra">
  <section className="hxBio" aria-label="About Hamza">
   <div><span className="hxTag">{hb("e6d8c73a4c5fd1d4","Behind the work")}</span><h2>{hb("ff8d032ef5ad8752","Hi, I’m")} <em>{hb("5d32ad7a1ed69a44","Hamza.")}</em></h2></div>
   <div><p>{hb("f1c20473c4d2c6fa","I’m a computer science student from Burhanpur, now based in Bhopal. I study AI and data science, design interfaces and capture the streets around me through photos and short films.")}</p>
   <a className="hxLink" href="#about">{hb("08c9481755b0d6ae","More about me ↗")}</a></div>
  </section>
  <section className="hxShow" aria-label="Featured projects">
   <div className="hxHeading"><h2>{hb("55b4d06fe22461bb","Selected")} <em>{hb("a2da2ddbccfbf5b3","projects")}</em></h2><a className="hxLink" href="#development">{hb("9b70db512f9e7a87","All projects ↗")}</a></div>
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
   <div className="hfCardText"><strong>{hb("be29e753bfc68aa6","Let’s")} <em>{hb("deedef65c07b7cfc","talk.")}</em></strong><p>{hb("9c897805d1b3940b","Have a project in mind?")}</p></div>
   <b className="hfArrow" aria-hidden="true">↗</b>
  </a>
  <a className="hfCard hfBeyond" href="#beyond-work" onClick={()=>window.scrollTo(0,0)}>
   <div className="hfCardText"><strong>{hb("e7881efe64decb56","Beyond")} <em>{hb("bccfe4e2727a0903","work.")}</em></strong><p>{hb("4cffa49f235a3efc","Travel, photos & moments")}</p></div>
   <b className="hfArrow" aria-hidden="true">↗</b>
  </a>
 </div>
 <HBSignature/>
</footer>

 </div>
}
