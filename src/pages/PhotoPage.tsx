import {useState,useRef,useEffect} from 'react'
import './hbPhoto.css'
const photos:{cat:string;title:string;url:string}[]=[
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-01.jpg"
  },
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-02.jpg"
  },
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-03.jpg"
  },
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-04.jpg"
  },
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-05.jpg"
  },
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-06.jpg"
  },
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-07.jpg"
  },
  {
    "cat": "Close-Up",
    "title": "Close-Up",
    "url": "/images/Photography/Close-Up/close-up-08.jpg"
  },
  {
    "cat": "Flowers",
    "title": "Flower",
    "url": "/images/Photography/Flower/flower-01.jpg"
  },
  {
    "cat": "Flowers",
    "title": "Flower",
    "url": "/images/Photography/Flower/flower-02.jpg"
  },
  {
    "cat": "Flowers",
    "title": "Flower",
    "url": "/images/Photography/Flower/flower-03.jpg"
  },
  {
    "cat": "Flowers",
    "title": "Flower",
    "url": "/images/Photography/Flower/flower-04.jpg"
  },
  {
    "cat": "Flowers",
    "title": "Flower",
    "url": "/images/Photography/Flower/flower-05.jpg"
  },
  {
    "cat": "Flowers",
    "title": "Flower",
    "url": "/images/Photography/Flower/flower-06.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-01.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-02.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-03.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-04.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-05.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-06.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-07.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-08.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-09.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-10.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-11.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-12.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-13.jpg"
  },
  {
    "cat": "Museum",
    "title": "Lalbagh Palace, Indore",
    "url": "/images/Photography/Museum/Lalbagh%20Palace%2C%20Indore/lalbagh-palace-indore-14.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-01.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-02.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-03.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-04.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-05.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-06.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-07.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-08.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-09.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-10.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-11.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-12.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-13.jpg"
  },
  {
    "cat": "Museum",
    "title": "Manav Sanghralaye, Bhopal",
    "url": "/images/Photography/Museum/Manav%20Sanghralaye%2C%20Bhopal/manav-sanghralaye-bhopal-14.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-01.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-02.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-03.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-04.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-05.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-06.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-07.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-08.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-09.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-10.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-11.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-12.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-13.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-14.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-15.jpg"
  },
  {
    "cat": "Nature",
    "title": "Nature & Landscape",
    "url": "/images/Photography/Nature%20%26%20Landscape/nature-landscape-16.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-01.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-02.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-03.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-04.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-05.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-06.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-07.jpg"
  },
  {
    "cat": "Sky",
    "title": "Sky",
    "url": "/images/Photography/Sky/sky-08.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-01.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-02.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-03.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-04.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-05.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-06.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-07.jpg"
  },
  {
    "cat": "Village",
    "title": "Village",
    "url": "/images/Photography/Village/village-08.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Animal",
    "url": "/images/Photography/Wildlife/Animal/animal-01.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Animal",
    "url": "/images/Photography/Wildlife/Animal/animal-02.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Animal",
    "url": "/images/Photography/Wildlife/Animal/animal-03.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Animal",
    "url": "/images/Photography/Wildlife/Animal/animal-04.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Animal",
    "url": "/images/Photography/Wildlife/Animal/animal-05.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Animal",
    "url": "/images/Photography/Wildlife/Animal/animal-06.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Animal",
    "url": "/images/Photography/Wildlife/Animal/animal-07.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-01.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-02.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-03.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-04.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-05.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-06.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-07.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-08.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-09.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-10.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-11.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-12.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-13.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-14.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-15.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-16.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-17.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-18.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-19.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-20.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-21.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Birds",
    "url": "/images/Photography/Wildlife/Birds/birds-22.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Reptile",
    "url": "/images/Photography/Wildlife/Reptile/reptile-01.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Reptile",
    "url": "/images/Photography/Wildlife/Reptile/reptile-02.jpg"
  },
  {
    "cat": "Wildlife",
    "title": "Reptile",
    "url": "/images/Photography/Wildlife/Reptile/reptile-03.jpg"
  }
]
const cats=['All',...new Set(photos.map(p=>p.cat))]
const num=(n:number)=>String(n).padStart(2,'0')
export default function PhotoPage(){
 const [cat,filter]=useState('All')
 const [i,pick]=useState(0)
 const [limit,more]=useState(6)
 const [zoom,enlarge]=useState(false)
 const box=useRef<HTMLDialogElement>(null)
 const start=useRef(0)
 const list=cat==='All'?photos:photos.filter(p=>p.cat===cat)
 const photo=list[i]
 function move(n:number){enlarge(false);pick(v=>(v+n+list.length)%list.length)}
 useEffect(()=>{
 function key(e:KeyboardEvent){
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
 e.preventDefault()
 enlarge(false)
 pick(v=>(v+(e.key==='ArrowRight'?1:-1)+list.length)%list.length)
 }}
 window.addEventListener('keydown',key)
 return ()=>window.removeEventListener('keydown',key)
 },[list.length])
 const swipe={onTouchStart:(e:React.TouchEvent)=>{start.current=e.touches[0].clientX},onTouchEnd:(e:React.TouchEvent)=>{const d=e.changedTouches[0].clientX-start.current;if(!zoom&&Math.abs(d)>55)move(d<0?1:-1)}}
 const controls=<div className="phLine"><b>{photo.title}</b><span aria-live="polite">{num(i+1)} / {num(list.length)}</span><button aria-label="Previous photo" onClick={()=>move(-1)}>←</button><button aria-label="Next photo" onClick={()=>move(1)}>→</button></div>
 const offset=Math.max(0,Math.floor(i/6)*6-limit+6)
 return <section className="hbPhoto">
 <div className="phNav"><a href="#home">← Back to home</a><a className="hbIG" href="https://www.instagram.com/click_by_hamzaa/" target="_blank" rel="noopener noreferrer">@click_by_hamzaa ↗</a><span>03 / 04</span></div>
 <h1><svg viewBox="0 0 700 140" preserveAspectRatio="none" aria-label="Photography"><text x="1" y="136" fontSize="155" textLength="696" lengthAdjust="spacingAndGlyphs">PHOTOGRAPHY</text></svg><em>The world through my lens.</em></h1>
 <div className="phTabs">{cats.map(c=><button key={c} aria-pressed={c===cat} onClick={()=>{filter(c);pick(0);more(6)}}>{c}</button>)}</div>
 <button className="phHero" {...swipe} onClick={()=>box.current?.showModal()} aria-label="Expand photo"><img key={photo.url} src={photo.url} alt={photo.title}/><span>⤢</span></button>
 {controls}
 <div className="phStrip">{list.slice(offset,offset+limit).map((p,k)=><button key={p.url} aria-label={'Photo '+(offset+k+1)} aria-pressed={offset+k===i} onClick={()=>{pick(offset+k);document.querySelector('.phHero')?.scrollIntoView({block:'nearest'})}}><img loading="lazy" src={p.url} alt={p.title}/></button>)}</div>
 {limit<list.length&&<button className="phMore" onClick={()=>more(v=>v+12)}>Load more ↓</button>}
 <dialog ref={box} onClose={()=>enlarge(false)} aria-label="Photo viewer">
 <div className="phScreen"><div className="phTools"><button onClick={()=>enlarge(!zoom)}>{zoom?'Fit':'Zoom 2×'}</button><button aria-label="Close" onClick={()=>box.current?.close()}>✕</button></div>
 <div key={photo.url} className={'phZoom'+(zoom?' enlarged':'')} {...swipe}><img src={photo.url} alt={photo.title}/></div>{controls}</div>
 </dialog></section>
}
