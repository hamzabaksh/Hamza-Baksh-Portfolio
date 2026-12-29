import {useState,useRef,useEffect} from 'react'
import {CodeXml,PenTool,Camera,Clapperboard,ChevronDown,ArrowUpRight,Menu,X} from 'lucide-react'
import './HBHeader.css'
const links=[
 ['development','Development & AI',CodeXml],
 ['graphic-design','Graphic Design',PenTool],
 ['photography','Photography',Camera],
 ['films','Films & Video Editing',Clapperboard]
] as const
type Props={mobile:boolean;setMobile:(v:boolean)=>void;contact:()=>void}
export default function HBHeader({mobile,setMobile,contact}:Props){
 const [work,toggle]=useState(false)
 const root=useRef<HTMLElement>(null)
 const trigger=useRef<HTMLButtonElement>(null)
 const burger=useRef<HTMLButtonElement>(null)
 const route=location.hash.slice(1)
 const close=()=>{toggle(false);setMobile(false)}
 useEffect(()=>{
  const reset=()=>{toggle(false);setMobile(false)}
  function outside(e:Event){if(!root.current?.contains(e.target as Node))reset()}
  function key(e:KeyboardEvent){
   if(e.key!=='Escape')return
   if(mobile){reset();burger.current?.focus()}
   else if(work){toggle(false);trigger.current?.focus()}
  }
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  document.addEventListener('keydown',key)
  window.addEventListener('hashchange',reset)
  const m=matchMedia('(max-width:768px)')
  m.addEventListener('change',reset)
  return ()=>{
   document.removeEventListener('pointerdown',outside)
   document.removeEventListener('focusin',outside)
   document.removeEventListener('keydown',key)
   window.removeEventListener('hashchange',reset)
   m.removeEventListener('change',reset)
  }
 },[mobile,work,setMobile])
 return <header className="hbHead" ref={root}>
 <a href="#home" onClick={close}><img src="/images/Branding/hb-logo.png" alt="Hamza Baksh home"/><span className="hbHeaderIdentity"><strong>Hamza Baksh</strong><small>Developer &amp; Visual Creator</small></span></a>
 <button className="hbBurger" ref={burger} aria-label="Navigation" aria-expanded={mobile} aria-controls="hbNav" onClick={()=>{toggle(!mobile);setMobile(!mobile)}}>{mobile?<X/>:<Menu/>}</button>
 <nav id="hbNav" className={mobile?'expanded':''}>
 <a className="hbMobileHome" href="#home" aria-current={(!route||route==='home'||route==='work')?'page':undefined} onClick={close}>Home</a>
 <div className="hbWork">
 <button ref={trigger} className={work||links.some(([id])=>id===route)?'selected':''} aria-expanded={work} aria-controls="hbChoices" onClick={()=>toggle(!work)}>Work <ChevronDown size={19}/></button>
 <div id="hbChoices" hidden={!work}>
 {links.map(([id,label,Icon])=><a key={id} href={'#'+id} aria-current={route===id?'page':undefined} onClick={close}><Icon/>{label}<ArrowUpRight size={19}/></a>)}
 </div></div>
 <a aria-current={route==='about'?'page':undefined} href="#about" className={route==='about'?'selected':''} onClick={close}>About</a>
 <a aria-current={route==='beyond-work'?'page':undefined} href="#beyond-work" className={route==='beyond-work'?'selected':''} onClick={close}>Beyond Work</a>
 </nav>
 {route==='contact'?<a className="hbCTA" href="#home" onClick={close}>← Home</a>:<button className="hbCTA" onClick={()=>{close();contact()}}>Let’s talk <ArrowUpRight size={20}/></button>}
 </header>
}
