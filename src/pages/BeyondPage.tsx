import {useRef,useState} from 'react'
import './hbBeyond.css'

const entries=[
 ['Travel Diaries','Notes from the road','Travel/travelling.png'],
 ['Behind the Scenes','Making a reel','behind-the-scenes/bts.png'],
 ['Playground','Creative experiments','Experiment/exp.png'],
 ['Personal Moments','Life outside work','Personal/personal.png'],
 ['College Life','Campus days','College/college-life.png'],
 ['Internship','Learning on the job','internship/intern.png']
]
const root='/images/beyond-work/'
export default function BeyondPage(){
 
 const [index,pick]=useState(0)
 const viewer=useRef<HTMLDialogElement>(null)
 const current=entries[index]
 function step(d:number){pick(n=>(n+d+entries.length)%entries.length)}
 return <section className="bwPage">
 <a href="#home">← Back to home</a>
 <h1><svg viewBox="0 0 520 150" preserveAspectRatio="none" aria-label="Beyond"><text y="146" fontSize="166" textLength="516" lengthAdjust="spacingAndGlyphs">BEYOND</text></svg><em>Work</em></h1>
 <p>Travel notes, reels and little experiments.</p>
 <div id="bwEntries">{entries.map(([title,,path],i)=>
 <button key={path} onClick={()=>{pick(i);viewer.current?.showModal()}}>
 <span className="bwPrint"><img src={root+path} alt=""/>
 {i===0&&<svg aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#ffe600" stroke="white" strokeWidth="3"/><path d="M36 26v12m28-12v12M19 54q31 52 62 0" stroke="black" fill="none" strokeWidth="6" strokeLinecap="round"/></svg>}
 </span>
 <b>{title} ↗</b></button>)}</div>
 
 <dialog ref={viewer} aria-label="Beyond Work" onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>
 <div><button aria-label="Close" onClick={()=>viewer.current?.close()}>✕</button>
 <img src={root+current[2]} alt={current[0]}/>
 <footer><button aria-label="Previous entry" onClick={()=>step(-1)}>←</button><span aria-live="polite">{current[0]} · {index+1}/6</span><button aria-label="Next entry" onClick={()=>step(1)}>→</button></footer></div>
 </dialog></section>
}
