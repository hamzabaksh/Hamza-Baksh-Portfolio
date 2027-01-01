import SpamCheck from '../SpamCheck'
import {hb} from '../content'
/* HB CONTACT FORM */
import { useRef, useState, type FormEvent } from 'react'
import './hbContactForm.css'

type Props = {endpoint:string; options:string[]}
type Status = 'idle'|'sending'|'sent'|'error'

export default function HBContactForm({endpoint,options}:Props){
 const [project,setProject] = useState('')
 const [message,setMessage] = useState('')
 const [customProject,setCustomProject] = useState('')
 const [status,setStatus] = useState<Status>('idle')
 const [error,setError] = useState('')
 const inFlight = useRef(false)
 const enabled=import.meta.env.VITE_HB_ENQUIRIES==='on'
 const [attempt,retry]=useState(0)
 const key=useRef('')
 const other = project === 'Other'
 const busy = status === 'sending'

 function clearFeedback(){
  if(status==='sent'||status==='error'){setStatus('idle');setError('')}
 }

 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  if(inFlight.current)return
  const form = e.currentTarget
  const data = new FormData(form)
  const name = String(data.get('name')||'').trim()
  const note = String(data.get('note')||'').trim()
  const custom = String(data.get('project_other')||'').trim()
  if(!name||!note||(other&&!custom)){
   setError('Please complete your name, project details and message.')
   setStatus('error')
   return
  }
  data.set('name',name)
  data.set('note',note)
  if(other)data.set('project_other',custom)
  inFlight.current=true
  setStatus('sending')
  setError('')
  const controller = new AbortController()
  const timeout = window.setTimeout(()=>controller.abort(),20000)
  try{
   if(enabled){
    if(!key.current)key.current=crypto.randomUUID()
    const response=await fetch('/api/enquire',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
     body:JSON.stringify({...Object.fromEntries(data),token:data.get('cf-turnstile-response'),id:key.current})})
    if(!response.ok||!(await response.json()).ok)throw Error()
    key.current=''
   }else{
   const response=await fetch(endpoint,{
    method:'POST',
    body:data,
    headers:{Accept:'application/json'},
    signal:controller.signal
   })
   if(!response.ok)throw new Error('Submission could not be confirmed')
   }
   form.reset()
   setProject('')
   setMessage('')
   setCustomProject('')
   setStatus('sent')
  }catch{
   setError("Could not confirm delivery. Please try again or contact me by email.")
   setStatus('error')
  }finally{
   if(enabled)retry(n=>n+1)
   window.clearTimeout(timeout)
   inFlight.current=false
  }
 }

 return <form className="hbSendForm" onSubmit={submit} aria-busy={busy} onChange={()=>{key.current='';clearFeedback()}}>
  <h3>{hb("bf584683df3ec373","Send a")} <em>{hb("847195816d070ac6","message.")}</em></h3>

  <div className="hbFormFields">
   <label className="hbFormField" htmlFor="hb-form-name">
    <span>{hb("431f0608b83322dd","Your name")}</span>
    <input id="hb-form-name" name="name" placeholder="e.g. Alex Morgan" autoComplete="name" maxLength={100} required disabled={busy}/>
   </label>
   <label className="hbFormField" htmlFor="hb-form-email">
    <span>{hb("e1f16670c2367f28","Your email")}</span>
    <input id="hb-form-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required disabled={busy}/>
   </label>
   <label className="hbFormField hbFormWide" htmlFor="hb-form-project">
    <span>{hb("542d1780a04a9a88","Project type")}</span>
    <select id="hb-form-project" name="project" value={project} onChange={e=>setProject(e.target.value)} required disabled={busy} className={project?'':'hbFormPlaceholder'}>
     <option value="" disabled>{hb("85567893e8a1745c","Select a project type")}</option>
     {options.map(option=><option value={option} key={option}>{option}</option>)}
    </select>
   </label>
   {other&&<label className="hbFormField hbFormWide hbOtherProject" htmlFor="hb-form-other">
    <span>{hb("8feddd33ba561c23","Specify your project")}</span>
    <input id="hb-form-other" name="project_other" value={customProject} onChange={e=>setCustomProject(e.target.value)} placeholder="e.g. Brand strategy, creative collaboration..." autoComplete="off" maxLength={120} required disabled={busy}/>
   </label>}
   <div className="hbFormField hbFormWide">
    <label htmlFor="hb-form-message">{hb("d1977e73c791c72b","Message")}</label>
    <div className="hbMessageBox">
     <textarea id="hb-form-message" name="note" value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell me about your idea..." maxLength={1200} rows={5} required disabled={busy} aria-describedby="hb-form-counter"/>
     <span id="hb-form-counter" className="hbMessageCounter">{message.length} / 1200</span>
    </div>
   </div>
  </div>

  {enabled&&<>
   <label className="hbFormField">WhatsApp with country code (optional)
   <input type="tel" name="phone" pattern="[+]?[0-9]{8,15}" placeholder="+919876543210" disabled={busy}/></label>
   <small>Your details will be stored to respond to this enquiry. Only share information needed for the project.</small>
   <SpamCheck key={attempt}/>
  </>}
  <button type="submit"  className="hbSendButton" disabled={busy}>
   {busy&&<span className="hbSendSpinner" aria-hidden="true"/>}
   <span>{busy?'Sending...':'Send message'}</span>
   {!busy&&<span aria-hidden="true" className="hbSendArrow">↗</span>}
  </button>
  {status==='sent'&&<div className="hbFormFeedback hbFormSuccess" role="status">{hb("fcec720021a64b0c","Message sent successfully. Thank you for reaching out!")}</div>}
  {status==='error'&&<div className="hbFormFeedback hbFormError" role="alert">{error}</div>}
 </form>
}
