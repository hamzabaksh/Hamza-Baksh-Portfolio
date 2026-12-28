/* HB Media Slideshow: shared by Photography and Films */
import {useEffect,useRef,useState} from 'react'
import './hbSlideshow.css'

type Options={
  frame:{current:HTMLElement|null}
  activeKey:string
  nextSrc?:string
  blocked:boolean
  advance:()=>void
}
export function useHBSlideshow({frame,activeKey,nextSrc,blocked,advance}:Options){
  const [paused,setPaused]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovering,setHovering]=useState(false)
  const [visible,setVisible]=useState(false)
  const [hidden,setHidden]=useState(()=>document.hidden)
  const run=useRef(advance)
  run.current=advance
  useEffect(()=>{
    const changed=()=>setHidden(document.hidden)
    document.addEventListener('visibilitychange',changed)
    return ()=>document.removeEventListener('visibilitychange',changed)
  },[])
  useEffect(()=>{
    const el=frame.current
    if(!el){setVisible(false);return}
    if(!('IntersectionObserver' in window)){setVisible(true);return}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.1})
    observer.observe(el)
    return ()=>observer.disconnect()
  },[frame,activeKey])
  useEffect(()=>{
    if(blocked||paused||hovering||hidden||!visible||!nextSrc)return
    let ready=false,due=false,finished=false
    const preload=new Image()
    const advanceWhenReady=()=>{if(ready&&due&&!finished){finished=true;run.current()}}
    preload.onload=preload.onerror=()=>{ready=true;advanceWhenReady()}
    preload.src=nextSrc
    if(preload.complete){ready=true}
    const timer=window.setTimeout(()=>{due=true;advanceWhenReady()},3000)
    // A slow/broken preview must never freeze the carousel permanently.
    const limit=window.setTimeout(()=>{if(!finished){finished=true;run.current()}},9000)
    return ()=>{
      finished=true
      window.clearTimeout(timer);window.clearTimeout(limit)
      preload.onload=null;preload.onerror=null
    }
  },[activeKey,nextSrc,blocked,paused,hovering,hidden,visible])
  return {paused,setPaused,
    hoverProps:{
      onPointerEnter:(e:React.PointerEvent)=>{if(e.pointerType==='mouse')setHovering(true)},
      onPointerLeave:()=>setHovering(false)
    }
  }
}
type Slide={src:string;alt:string;id:number}
export function HBSlideImage({src,alt,fallback}:{src:string;alt:string;fallback?:string}){
  const sequence=useRef(0)
  const [layers,setLayers]=useState<{front:Slide;back:Slide|null}>({front:{src,alt,id:0},back:null})
  useEffect(()=>{
    let alive=true
    const probe=new Image()
    const apply=(url:string)=>{
      if(!alive)return
      setLayers(old=>old.front.src===url&&old.front.alt===alt?old:{
        front:{src:url,alt,id:++sequence.current},back:old.front
      })
    }
    probe.onload=()=>apply(probe.src.startsWith(location.origin)?probe.src.slice(location.origin.length):probe.src)
    probe.onerror=()=>{
      if(fallback&&probe.src!==new URL(fallback,location.href).href){probe.src=fallback}
      else apply(src)
    }
    probe.src=src
    if(probe.complete&&probe.naturalWidth)apply(src)
    return ()=>{alive=false;probe.onload=null;probe.onerror=null}
  },[src,alt,fallback])
  useEffect(()=>{
    if(!layers.back)return
    const t=window.setTimeout(()=>setLayers(old=>old.front.id===layers.front.id?{...old,back:null}:old),650)
    return ()=>window.clearTimeout(t)
  },[layers.front.id,layers.back])
  return <span className="hbSlideFrame">
    {layers.back&&<img key={layers.back.id} className="hbSlideBack" src={layers.back.src} alt="" aria-hidden="true" decoding="async"/>}
    <img key={layers.front.id} className="hbSlideFront" src={layers.front.src} alt={layers.front.alt} decoding="async" onError={e=>{
      const img=e.currentTarget
      if(fallback&&img.src!==new URL(fallback,location.href).href)img.src=fallback
    }}/>
  </span>
}
export function HBSlideToggle({paused,onClick}:{paused:boolean;onClick:()=>void}){
  const label=paused?'Resume automatic slideshow':'Pause automatic slideshow'
  return <button type="button" className="hbSlideToggle" onClick={onClick} title={label} aria-label={label}>
    {paused?<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5 19 12 8 18.5Z" fill="currentColor"/></svg>:
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/></svg>}
  </button>
}
