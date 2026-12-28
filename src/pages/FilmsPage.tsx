import {useState,useRef} from 'react'
import {edits,reel} from './hbFilmData'
import './hbFilms.css'
import {HBSlideImage,HBSlideToggle,useHBSlideshow} from './hbSlideshow'
export default function FilmsPage(){
 const [cat,filter]=useState('All')
 const [film,select]=useState(reel)
 const [error,fail]=useState(false)
 const [watching,setWatching]=useState(false)
 const [modalOpen,setModalOpen]=useState(false)
 const frame=useRef<HTMLDivElement>(null)
 const strip=useRef<HTMLDivElement>(null)
 const modal=useRef<HTMLDialogElement>(null)
 const list=edits.filter(e=>cat==='All'||e.cat===cat)
 const slides=cat==='All'?[reel,...list]:list
 const slideIndex=Math.max(0,slides.findIndex(e=>e.poster===film.poster))
 const nextFilm=slides.length>1?slides[(slideIndex+1)%slides.length]:null
 const slideshow=useHBSlideshow({
  frame,activeKey:cat+'|'+film.poster,nextSrc:nextFilm?.poster,
  blocked:watching||modalOpen||slides.length<2,
  advance:()=>{if(nextFilm)show(nextFilm)}
 })
 function show(e:typeof reel){select(e);fail(false);setWatching(false)}
 function openFeatured(){
  if(film.video&&!error){setWatching(true);return}
  modal.current?.showModal();setModalOpen(true)
 }
 function toggleSlides(){
  if(watching){setWatching(false);slideshow.setPaused(false)}
  else slideshow.setPaused(v=>!v)
 }
 function slide(n:number){
  const el=strip.current
  if(!el)return
  const max=el.scrollWidth-el.clientWidth
  el.scrollTo({left:n>0&&el.scrollLeft>=max-2?0:n<0&&el.scrollLeft<2?max:el.scrollLeft+n*el.clientWidth,behavior:'smooth'})
 }
 return <section className="hbFilms">
 <div className="fLine"><a href="#home">← Back to home</a><span>04 / 04</span></div>
 <h1><svg viewBox="0 0 440 140" preserveAspectRatio="none" aria-label="Films"><text y="136" fontSize="155" textLength="437" lengthAdjust="spacingAndGlyphs">FILMS</text></svg><em>&amp; Video Editing</em></h1>
 <div className="fTabs">{['All',...new Set(edits.map(e=>e.cat))].map(c=><button key={c} aria-pressed={cat===c} onClick={()=>{filter(c);show(c==='All'?reel:edits.find(e=>e.cat===c)!);strip.current?.scrollTo(0,0)}}>{c}</button>)}</div>
 <div className="fHero" ref={frame} {...slideshow.hoverProps}>
 {watching&&film.video&&!error?<video key={film.video} src={film.video} poster={film.poster} controls autoPlay playsInline preload="metadata" onError={()=>{fail(true);setWatching(false)}} aria-label={film.title}/>:<button onClick={openFeatured} aria-label={(film.video&&!error?'Play ':'Expand ')+film.title}><HBSlideImage src={film.poster} alt={film.title}/><b className="hbFilmLabel">{film.title}</b>{film.video&&!error?<span className="hbFilmPlay" aria-hidden="true">▶</span>:<span aria-hidden="true">⤢</span>}</button>}
 </div>
 {error&&<p>Video unavailable. Check the MP4 file.</p>}
 <div className="fLine"><h2>Selected edits</h2>{slides.length>1&&<HBSlideToggle paused={slideshow.paused||watching} onClick={toggleSlides}/>}{list.length>1&&<><button aria-label="Previous edits" onClick={()=>slide(-1)}>←</button><button aria-label="Next edits" onClick={()=>slide(1)}>→</button></>}</div>
 <div className="fStrip" ref={strip}>{list.map(e=><button key={e.poster} aria-pressed={e===film} onClick={()=>show(e)}><img loading="lazy" src={e.poster} alt=""/><span>{e.video?'▶ ':''}{e.title}</span></button>)}</div>
 {film!==reel&&<button className="fReturn" onClick={()=>{filter('All');show(reel)}}>← Showreel</button>}
 <dialog ref={modal} aria-label={film.title} onClose={()=>setModalOpen(false)}><button aria-label="Close preview" onClick={()=>modal.current?.close()}>✕</button>{modalOpen&&<img src={film.poster} alt={film.title}/>}</dialog>
 </section>
}
