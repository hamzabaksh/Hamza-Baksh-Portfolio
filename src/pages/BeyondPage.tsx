import {hb} from '../content'
import {useRef,useState} from 'react'
import './hbBeyond.css'

const entries=[
 [hb("02c98fca8abc2101","Travel Diaries"),hb("e6cbcd1794558532","Notes from the road"),hb("57c683c1059b61b2","/images/beyond-work/Travel/travelling.png")],
 [hb("870315b72af9f32b","Behind the Scenes"),hb("294b0b85b17b5066","Making a reel"),hb("23ade66e64373319","/images/beyond-work/behind-the-scenes/bts.png")],
 [hb("953bb78ddd456236","Playground"),hb("079c1926c4525464","Creative experiments"),hb("8672b5619533b241","/images/beyond-work/Experiment/exp.png")],
 [hb("6a150de54b1bb2a8","Personal Moments"),hb("cea6dec1ed835181","Life outside work"),hb("bd4cea7ae15d3c82","/images/beyond-work/Personal/personal.png")],
 [hb("a0c02d2fd6e5a675","College Life"),hb("53aa2ec85eb21a80","Campus days"),hb("f26a3c8837be34e6","/images/beyond-work/College/college-life.png")],
 [hb("ec85c3f91a91ae05","Internship"),hb("c450f46a558741a5","Learning on the job"),hb("dfd42b5fff7e18d3","/images/beyond-work/internship/intern.png")]
]

export default function BeyondPage(){
 
 const [index,pick]=useState(0)
 const viewer=useRef<HTMLDialogElement>(null)
 const current=entries[index]
 function step(d:number){pick(n=>(n+d+entries.length)%entries.length)}
 return <section className="bwPage">
 <a href="#home">{hb("f5877852a367d85c","← Back to home")}</a>
 <h1><svg viewBox="0 0 520 150" preserveAspectRatio="none" aria-label="Beyond"><text y="146" fontSize="166" textLength="516" lengthAdjust="spacingAndGlyphs">{hb("d95bc1a38e574993","BEYOND")}</text></svg><em>{hb("3d1915117c166004","Work")}</em></h1>
 <p>{hb("5a7f94ba45abb3e0","Travel notes, reels and little experiments.")}</p>
 <div id="bwEntries">{entries.map(([title,,path],i)=>
 <button key={path} onClick={()=>{pick(i);viewer.current?.showModal()}}>
 <span className="bwPrint"><img src={path} alt=""/>
 {i===0&&<svg aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#ffe600" stroke="white" strokeWidth="3"/><path d="M36 26v12m28-12v12M19 54q31 52 62 0" stroke="black" fill="none" strokeWidth="6" strokeLinecap="round"/></svg>}
 </span>
 <b>{title} ↗</b></button>)}</div>
 
 <dialog ref={viewer} aria-label="Beyond Work" onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}>
 <div><button aria-label="Close" onClick={()=>viewer.current?.close()}>✕</button>
 <img src={current[2]} alt={current[0]}/>
 <footer><button aria-label="Previous entry" onClick={()=>step(-1)}>←</button><span aria-live="polite">{current[0]} · {index+1}/6</span><button aria-label="Next entry" onClick={()=>step(1)}>→</button></footer></div>
 </dialog></section>
}
