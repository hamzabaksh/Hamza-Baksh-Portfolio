import {hb} from '../content'
import HBContactForm from "./HBContactForm"
import {useId as hbInstaUseId} from "react"
import {HBSignature} from '../HBHome'
import {useRef} from 'react'
import {X,ArrowUpRight,ChevronDown} from 'lucide-react'
import './hbContact.css'
import './hbSocialV2.css'
function HbGmail(){return <svg aria-hidden="true" viewBox="0 0 24 24" style={{background:'white',padding:'clamp(7px,.65vw,11px)',boxShadow:'inset 0 0 0 1px #0001'}}>
<path fill="#4285F4" d="M0 7.5V19q0 1.5 1.5 1.5H5V11Z"/>
<path fill="#34A853" d="M24 7.5V19q0 1.5-1.5 1.5H19V11Z"/>
<path fill="#EA4335" d="M5 5l7 5.25L19 5v6.25l-7 5.25-7-5.25Z"/>
<path fill="#C5221F" d="M0 7.5V6a2.5 2.5 0 0 1 4-2l1 .75v6.5Z"/>
<path fill="#FBBC04" d="M24 7.5V6a2.5 2.5 0 0 0-4-2l-1 .75v6.5Z"/></svg>}
function HbWhatsApp(){return <svg aria-hidden="true" viewBox="0 0 24 24" style={{background:'#25D366',padding:'clamp(5px,.5vw,9px)'}}>
<path fill="none" stroke="white" strokeWidth="1.8" d="M3.7 16.7A9.5 9.5 0 1 1 7.4 20.4L2.4 21.8Z"/>
<path fill="white" d="M8 6.8q-.9.1-1.3 1.6c-.9 3.6 5.5 10.1 9.4 8.5 1-.4 1.5-1.2 1.5-2.3l-3-1.5q-.4-.2-.7.2l-1 1.2q-2.6-1.1-3.8-3.5l.9-1.2q.2-.3 0-.7L9 6.8Z"/></svg>}
function HbLinkedIn(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"><rect x="1" y="1" width="22" height="22" rx="2" fill="#0A66C2"/><circle cx="6" cy="6" r="1.85" fill="white"/><path fill="white" d="M4.4 9h3.2v11H4.4Zm5.4 0H13v1.5c1.5-2.6 7-2.8 7 2.9V20h-3.3v-5.9c0-3.1-3.6-3-3.6.1V20H9.8Z"/></svg>}
function HbGitHub(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.69.83.58A12 12 0 0 0 12 .3Z"/></svg>}
/* HB INSTAGRAM ICONS */
/* The same gradient and geometry as the footer brand mark; each instance has its own gradient ID. */
function InstaMark(){
 const id=hbInstaUseId()
 return <svg className="hbInstaBrand" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"><defs><linearGradient id={id} x1="1" y1="23" x2="23" y2="1" gradientUnits="userSpaceOnUse"><stop stopColor="#FCA311"/><stop offset=".48" stopColor="#E1306C"/><stop offset="1" stopColor="#833AB4"/></linearGradient></defs><rect x="2.5" y="2.5" width="19" height="19" rx="5.2" stroke={'url(#'+id+')'} strokeWidth="2.5"/><circle cx="12" cy="12" r="4.25" stroke={'url(#'+id+')'} strokeWidth="2.3"/><circle cx="17.7" cy="6.5" r="1.25" fill="#E1306C"/></svg>
}
type HBInstaIconProps={size?:number;strokeWidth?:number}
function HBInstaPersonal({size=40}:HBInstaIconProps){
 return <svg className="hbIgTileIcon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
 <path d="M5.05 9.34C4.4 5.38 7.1 2.3 11.2 2c2.25-.16 4.18-1.2 5.05.09.61.9-.14 2.38-1.08 2.56-1.64-.34-3.04.08-4.45.89-2.14.9-4.07 1.67-5.67 3.8Z"/>
 <path d="M8 10.55c.82-2.08 2.88-4.24 5.58-4.61 1.66-.23 2.82.68 3.24 2.15l.65 1.52 2.23 1.48-1.87.88-.2.76 1.19.88-1.18.68.48.98-1.44.83 1.25 1.66-3.88-.92-.04 2.49L22 22H2l5.08-3.54 2.42-1.95.24-3.11c-1.59.29-2.77-1.09-2.4-2.2.12-.38.35-.6.66-.65Z"/>
 </svg>
}
function HBInstaCamera({size=40}:HBInstaIconProps){
 return <svg className="hbIgTileIcon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M8.3 3.1h7.4l1.57 2.7h3.13A3.6 3.6 0 0 1 24 9.4v9A3.6 3.6 0 0 1 20.4 22H3.6A3.6 3.6 0 0 1 0 18.4v-9a3.6 3.6 0 0 1 3.6-3.6h3.14L8.3 3.1ZM12 8.2a5.8 5.8 0 1 0 0 11.6 5.8 5.8 0 0 0 0-11.6Zm0 2.1a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 0 1 0-7.4Zm6.5-2.8a1.1 1.1 0 1 0 0 2.2h1.8a1.1 1.1 0 0 0 0-2.2h-1.8Z"/></svg>
}
function HBInstaCreative({size=40}:HBInstaIconProps){
 return <svg className="hbIgTileIcon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
 <path fillRule="evenodd" d="m2.8 4.9 13.8 5.9 1.8 6.8-5.2 4-6.3-4.4L2.8 4.9Zm2.54 2.35 6.05 6.28a1.72 1.72 0 1 0 1.1-1.06L5.34 7.25Z"/>
 <path d="m14.1 22.4 5.12-3.9 1.53 1.99-5.14 3.8z"/>
 <path d="M19.4.8c.46 3.15 1.45 4.14 4.6 4.6-3.15.46-4.14 1.45-4.6 4.6-.46-3.15-1.45-4.14-4.6-4.6 3.15-.46 4.14-1.45 4.6-4.6Z"/>
 </svg>
}
const email='hamzabaksh99@gmail.com'
const profiles=[{label:'Personal',id:'hamza__baksh',Icon:HBInstaPersonal},{label:'Photography',id:'click_by_hamzaa',Icon:HBInstaCamera},{label:'Creative',id:'hamzas_creative',Icon:HBInstaCreative}]
export default function ContactPage(){
 const dialog=useRef<HTMLDialogElement>(null)
 const hbContactEndpoint="https://formspree.io/f/xaejvwnz"

 const mail='mailto:'+email+'?subject=Project%20inquiry%20%E2%80%94%20Portfolio&body='+encodeURIComponent("Hey Hamza Baksh,\n\nI came across your portfolio and have a project in mind. Are you available for a quick conversation this week?\n\nA little about the project:\n")
 const wa='https://wa.me/918435400253?text='+encodeURIComponent("Hey Hamza Baksh! I found your portfolio and would love to discuss a project with you. When would be a good time to chat?")
 return <div className="hbC">
 
 <div className="cGrid">
 <section>
 <h1 aria-label="Let's talk"><span>{hb("9de3645e0328b38b","LET’S")}</span><em>{hb("b1fe5c1b5a07d804","Talk")}</em><i><svg viewBox="0 0 100 100"><path d="M37 25v12m26-12v12M19 54q31 54 62 0" fill="none" stroke="black" strokeWidth="7" strokeLinecap="round"/></svg></i></h1>
<svg className="plane" viewBox="0 0 500 180" fill="none" stroke="#2635ff" strokeLinecap="round" strokeWidth="4"><path d="M5 170C70 80 180 190 232 104S110 83 225 133Q280 162 374 82" strokeDasharray="4 10"/><path d="M348 49 464 26 408 105 391 90 365 105 370 67Z M370 67 464 26 383 82 365 105 M383 82 408 105 M464 10l2-8m9 14 11-10m-5 22 14-1"/></svg>

<h2>{hb("7ed7ff6d01919ffc","Have a project")} <em>{hb("708fb8454ce32860","in mind?")}</em></h2><p>{hb("7e1ac30352cdac9a","Tell me what you’re building and how I can help.")}</p>
<div className="cMail"><a style={{width:"100%"}} href={mail}><HbGmail/><span><small>{hb("fc41c98fe98bc43a","Email")}</small>{email}</span><ArrowUpRight style={{marginLeft:"auto",border:"1px solid var(--line)",borderRadius:"50%",padding:8,width:40,height:40,flexShrink:0}}/></a></div>
<a className="cWa" href={wa} target="_blank" rel="noreferrer"><HbWhatsApp/><span><small>{hb("88a2c52c2cfa71eb","WhatsApp")}</small>+91 84354 00253</span><ArrowUpRight/></a>
<style>{`.hbC .cSocial > * > svg:first-child{width:21px;height:21px;flex:none}@media(max-width:600px){.hbC .cSocial > * > svg:first-child{width:17px;height:17px}.hbC .cSocial > *{padding-inline:.5em}.hbC .cSocial > * > svg:last-child{width:12px}}`}</style><div className="cSocial"><button aria-haspopup="dialog" onClick={e=>{
 const d=dialog.current
 if(!d)return
 const r=e.currentTarget.getBoundingClientRect()
 d.showModal();d.style.maxHeight=(innerHeight-20)+"px"
 d.style.left=Math.max(8,Math.min(innerWidth-d.offsetWidth-8,r.left))+'px'
 d.style.top=Math.max(8,Math.min(innerHeight-d.offsetHeight-8,r.top>d.offsetHeight+14?r.top-d.offsetHeight-10:r.bottom+10))+'px'
}}><InstaMark/>{hb("8bc9ad1ceda000a1","Instagram")}<ChevronDown size={15}/></button>
<a href={hb("5694e81ff7bb91d5","https://www.linkedin.com/in/md-hamza-baksh/")} target="_blank" rel="noreferrer"><HbLinkedIn/>{hb("7a729b1800c91d82","LinkedIn")}<ArrowUpRight size={16}/></a>
<a href={hb("c9374f52826fc25d","https://github.com/hamzabaksh")} target="_blank" rel="noreferrer"><HbGitHub/>{hb("add7847127bb7b36","GitHub")}<ArrowUpRight size={16}/></a></div>
</section>
<HBContactForm endpoint={hbContactEndpoint || "https://formspree.io/f/xaejvwnz"} options={["Development","Graphic Design","Photography","Video Editing","Other"]} /></div>
<footer className="hbContactSign"><HBSignature/></footer>
<dialog ref={dialog} aria-label="Instagram profiles" onClick={e=>{const d=e.currentTarget,r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}>
<div><InstaMark/>{hb("8bc9ad1ceda000a1","Instagram")}<button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
{profiles.map(({id,label,Icon})=><a key={id} href={'https://www.instagram.com/'+id+'/'} target="_blank" rel="noreferrer"><Icon size={40} strokeWidth={1.8}/><span>{label}<small>@{id}</small></span><ArrowUpRight size={18}/></a>)}</dialog>
</div>
}
