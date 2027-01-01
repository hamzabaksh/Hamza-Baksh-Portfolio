import {useEffect,useRef} from 'react'
type Widget={render:(el:HTMLElement,options:Record<string,string>)=>string,remove:(id:string)=>void}
export default function SpamCheck(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  let script=document.querySelector<HTMLScriptElement>('#hbCheck')
  let id:string|undefined
  const api=()=> (window as Window & {turnstile?:Widget}).turnstile
  const mount=()=>{if(ref.current&&id===undefined)id=api()?.render(ref.current,{sitekey:import.meta.env.VITE_HB_TURNSTILE_SITE,action:'enquiry',size:'flexible'})}
  if(!script){
   script=document.createElement('script')
   script.id='hbCheck'
   script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
   document.head.append(script)
  }
  script.addEventListener('load',mount)
  mount()
  return ()=>{script.removeEventListener('load',mount);if(id!==undefined)api()?.remove(id)}
 },[])
 return <div ref={ref}/>
}
