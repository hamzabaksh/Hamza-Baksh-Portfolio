import {HBSignature} from '../HBHome'
import {useRef,useState} from 'react'
import {Aperture,PenTool,UserRound,X,ArrowUpRight,ChevronDown} from 'lucide-react'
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
function InstaMark(){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.8" r=".65" fill="currentColor"/></svg>}
const email='hamzabaksh99@gmail.com'
const profiles=[{label:'Personal',id:'hamza__baksh',Icon:UserRound},{label:'Photography',id:'click_by_hamzaa',Icon:Aperture},{label:'Creative',id:'hamzas_creative',Icon:PenTool}]
export default function ContactPage(){
 const dialog=useRef<HTMLDialogElement>(null)
 const hbContactEndpoint="https://formspree.io/f/xaejvwnz"
 const [sendStatus,setSendStatus]=useState<'idle'|'sending'|'sent'|'error'|'setup'>('idle')
 const mail='mailto:'+email+'?subject=Project%20inquiry%20%E2%80%94%20Portfolio&body='+encodeURIComponent("Hey Hamza Baksh,\n\nI came across your portfolio and have a project in mind. Are you available for a quick conversation this week?\n\nA little about the project:\n")
 const wa='https://wa.me/918435400253?text='+encodeURIComponent("Hey Hamza Baksh! I found your portfolio and would love to discuss a project with you. When would be a good time to chat?")
 return <div className="hbC">
 
 <div className="cGrid">
 <section>
 <h1 aria-label="Let's talk"><span>LET’S</span><em>Talk</em><i><svg viewBox="0 0 100 100"><path d="M37 25v12m26-12v12M19 54q31 54 62 0" fill="none" stroke="black" strokeWidth="7" strokeLinecap="round"/></svg></i></h1>
<svg className="plane" viewBox="0 0 500 180" fill="none" stroke="#2635ff" strokeLinecap="round" strokeWidth="4"><path d="M5 170C70 80 180 190 232 104S110 83 225 133Q280 162 374 82" strokeDasharray="4 10"/><path d="M348 49 464 26 408 105 391 90 365 105 370 67Z M370 67 464 26 383 82 365 105 M383 82 408 105 M464 10l2-8m9 14 11-10m-5 22 14-1"/></svg>

<h2>Have a project <em>in mind?</em></h2><p>Tell me what you’re building and how I can help.</p>
<div className="cMail"><a style={{width:"100%"}} href={mail}><HbGmail/><span><small>Email</small>{email}</span><ArrowUpRight style={{marginLeft:"auto",border:"1px solid var(--line)",borderRadius:"50%",padding:8,width:40,height:40,flexShrink:0}}/></a></div>
<a className="cWa" href={wa} target="_blank" rel="noreferrer"><HbWhatsApp/><span><small>WhatsApp</small>+91 84354 00253</span><ArrowUpRight/></a>
<style>{`.hbC .cSocial > * > svg:first-child{width:21px;height:21px;flex:none}@media(max-width:600px){.hbC .cSocial > * > svg:first-child{width:17px;height:17px}.hbC .cSocial > *{padding-inline:.5em}.hbC .cSocial > * > svg:last-child{width:12px}}`}</style><div className="cSocial"><button aria-haspopup="dialog" onClick={e=>{
 const d=dialog.current
 if(!d)return
 const r=e.currentTarget.getBoundingClientRect()
 d.showModal();d.style.maxHeight=(innerHeight-20)+"px"
 d.style.left=Math.max(8,Math.min(innerWidth-d.offsetWidth-8,r.left))+'px'
 d.style.top=Math.max(8,Math.min(innerHeight-d.offsetHeight-8,r.top>d.offsetHeight+14?r.top-d.offsetHeight-10:r.bottom+10))+'px'
}}><InstaMark/>Instagram<ChevronDown size={15}/></button>
<a href="https://www.linkedin.com/in/md-hamza-baksh/" target="_blank" rel="noreferrer"><HbLinkedIn/>LinkedIn<ArrowUpRight size={16}/></a>
<a href="https://github.com/hamzabaksh" target="_blank" rel="noreferrer"><HbGitHub/>GitHub<ArrowUpRight size={16}/></a></div>
</section>
<form onSubmit={async e=>{
   e.preventDefault()
   if(sendStatus==='sending')return
   if(!hbContactEndpoint){setSendStatus('setup');return}
   const form=e.currentTarget
   setSendStatus('sending')
   try{
    const response=await fetch(hbContactEndpoint,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}})
    if(!response.ok)throw new Error('Message submission failed')
    form.reset()
    setSendStatus('sent')
   }catch{setSendStatus('error')}
  }}>

<h3>Send a message</h3>
<input name="name" aria-label="Your name" placeholder="Your name" required/>
<input name="email" type="email" aria-label="Your email" placeholder="Your email" required/>
<select name="project" aria-label="Project type" required defaultValue=""><option value="" disabled>Project type</option>{['Development','Graphic Design','Photography','Video Editing','Other'].map(v=><option key={v}>{v}</option>)}</select>
<textarea name="note" aria-label="Message" placeholder="Message" required maxLength={1200}/>
<button type="submit" disabled={sendStatus==='sending'}>{sendStatus==='sending'?'Sending…':'Send message ↗'}</button>
{sendStatus!=='idle'&&<div role="status">{sendStatus==='sending'?'Sending your message…':sendStatus==='sent'?'Message sent. Thank you for reaching out!':sendStatus==='setup'?'The message form is not connected yet. Please use email or WhatsApp.':'Message could not be sent. Please retry or contact me via email.'}</div>}

</form></div>
<footer className="hbContactSign"><HBSignature/></footer>
<dialog ref={dialog} aria-label="Instagram profiles" onClick={e=>{const d=e.currentTarget,r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}>
<div><InstaMark/>Instagram<button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
{profiles.map(({id,label,Icon})=><a key={id} href={'https://www.instagram.com/'+id+'/'} target="_blank" rel="noreferrer"><Icon size={40} strokeWidth={1.8}/><span>{label}<small>@{id}</small></span><ArrowUpRight size={18}/></a>)}</dialog>
</div>
}
