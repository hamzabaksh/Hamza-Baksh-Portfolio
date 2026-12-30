import HBWelcomeGate from './HBWelcomeGate'
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import {project,values} from './content'
const root=createRoot(document.getElementById('root')!)
async function start(){
 if(/^\/admin\/?$/.test(location.pathname)){
  const {default:Studio}=await import('./Studio')
  root.render(<Studio/>)
  return
 }
 if(parent!==window && location.search.startsWith('?hb-preview') && document.referrer.startsWith(location.origin+'/')){
  Object.assign(values,parent.hbPreview)
  window.hbMedia=Object.create(null)
 }else if(project){
  try{
   const res=await fetch('https://firestore.googleapis.com/v1/projects/'+project+'/databases/(default)/documents/hb/live',{cache:'no-store',signal:AbortSignal.timeout(4000)})
   if(res.ok)Object.assign(values,JSON.parse((await res.json()).fields.content.stringValue))
  }catch{ /* Keep bundled content available offline. */ }
 }
 const {default:App}=await import('./App')
 root.render(<StrictMode><HBWelcomeGate><App /></HBWelcomeGate></StrictMode>)
}
void start()
