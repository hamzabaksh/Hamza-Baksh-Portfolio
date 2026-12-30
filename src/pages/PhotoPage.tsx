import {hb} from '../content'
/* HB Photography — recursive album gallery */
import {useState,useRef,useEffect,useMemo} from 'react'
import {values} from '../content'
import {gallery,displayPhoto} from '../gallery'
type HBPhoto=ReturnType<typeof displayPhoto>
const photos=gallery(values).items.map(displayPhoto)
import './hbPhoto.css'
import {HBSlideImage,HBSlideToggle,useHBSlideshow} from './hbSlideshow'
const cats=['All',...new Set(photos.map(p=>p.cat))]
const PAGE_SIZE=12
const num=(n:number)=>String(n).padStart(2,'0')
const albumKey=(parts:string[])=>JSON.stringify(parts)
const ALL='all'
const DIRECT='direct'

function PhotoImage({photo,mode,alt,className}:{photo:HBPhoto;mode:'thumbnail'|'preview'|'original';alt:string;className?:string}){
 const first=mode==='thumbnail'?photo.thumb:mode==='preview'?photo.preview:photo.url
 const [src,setSrc]=useState(first)
 const [failed,setFailed]=useState(false)
 return failed?<div className="phImageError" role="img" aria-label="Image unavailable">{hb("c14cb1b5d228540e","Image unavailable")}</div>:
  <img className={className} src={src} alt={alt}
   loading={mode==='thumbnail'?'lazy':'eager'} decoding="async"
   fetchPriority={mode==='preview'?'high':mode==='thumbnail'?'low':'auto'}
   onError={()=>{if(src!==photo.url)setSrc(photo.url);else setFailed(true)}}/>
}

export default function PhotoPage(){
 const [cat,filter]=useState('All')
 const [album,setAlbum]=useState(ALL)
 const [i,pick]=useState(0)
 const [zoom,enlarge]=useState(false)
 const [viewerOpen,setViewerOpen]=useState(false)
 const box=useRef<HTMLDialogElement>(null)
 const hero=useRef<HTMLButtonElement>(null)
 const swipeStart=useRef<number|null>(null)
 const categoryPhotos=useMemo(()=>cat==='All'?photos:photos.filter(p=>p.cat===cat),[cat])
 const albums=useMemo(()=>{
  if(cat==='All')return []
  const values=new Map<string,string[]>()
  for(const p of categoryPhotos)for(let n=1;n<=p.folders.length;n++){
   const parts=p.folders.slice(0,n)
   values.set(albumKey(parts),parts)
  }
  return [...values.entries()].sort((a,b)=>a[1].join(' / ').localeCompare(b[1].join(' / '),undefined,{numeric:true}))
 },[cat,categoryPhotos])
 const list=useMemo(()=>{
  if(album===ALL)return categoryPhotos
  if(album===DIRECT)return categoryPhotos.filter(p=>!p.folders.length)
  const parts=JSON.parse(album) as string[]
  return categoryPhotos.filter(p=>parts.every((v,k)=>p.folders[k]===v))
 },[categoryPhotos,album])
 const index=list.length?Math.max(0,Math.min(i,list.length-1)):0
 const photo=list[index]
 const page=Math.floor(index/PAGE_SIZE)
 const offset=page*PAGE_SIZE
 const pageCount=Math.ceil(list.length/PAGE_SIZE)
 const visible=list.slice(offset,offset+PAGE_SIZE)
 const nextPhoto=list.length>1?list[(index+1)%list.length]:null
 const slideshow=useHBSlideshow({
  frame:hero,activeKey:cat+'|'+album+'|'+(photo?.url||''),nextSrc:nextPhoto?.preview,
  blocked:viewerOpen||list.length<2,
  advance:()=>pick(v=>(Math.max(0,Math.min(v,list.length-1))+1)%list.length)
 })

 function selectCat(c:string){filter(c);setAlbum(ALL);pick(0);enlarge(false)}
 function selectAlbum(a:string){setAlbum(a);pick(0);enlarge(false)}
 function move(n:number){if(!list.length)return;enlarge(false);pick(v=>(Math.max(0,Math.min(v,list.length-1))+n+list.length)%list.length)}
 function changePage(n:number){
  const p=Math.max(0,Math.min(page+n,pageCount-1))
  pick(p*PAGE_SIZE);enlarge(false)
 }
 function openViewer(){
  if(!photo||!box.current)return
  setViewerOpen(true);enlarge(false);box.current.showModal()
 }
 function closeViewer(){setViewerOpen(false);enlarge(false)}
 useEffect(()=>{
  function key(e:KeyboardEvent){
   const target=e.target as HTMLElement|null
   if(target?.matches('input,textarea,select,[contenteditable=true]')||e.altKey||e.ctrlKey||e.metaKey||!list.length)return
   if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
   // Keep tab and button keyboard interaction usable; use gallery arrows while viewing.
   if(!viewerOpen&&target?.closest('.phTabs,.phAlbums,.phPagination'))return
   e.preventDefault();enlarge(false)
   pick(v=>(Math.max(0,Math.min(v,list.length-1))+(e.key==='ArrowRight'?1:-1)+list.length)%list.length)
  }
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[list.length,viewerOpen])
 const swipe={
  onTouchStart:(e:React.TouchEvent)=>{swipeStart.current=e.touches[0].clientX},
  onTouchEnd:(e:React.TouchEvent)=>{
   const start=swipeStart.current;swipeStart.current=null
   if(start===null||zoom)return
   const d=e.changedTouches[0].clientX-start
   if(Math.abs(d)>55)move(d<0?1:-1)
  }
 }
 const controls=photo?<div className="phLine">
  <div className="phPhotoMeta"><b>{photo.title}</b><small>{[photo.cat,...photo.folders].join(' / ')}</small></div>
  <span aria-live={slideshow.paused||viewerOpen?"polite":"off"}>{num(index+1)} / {num(list.length)}</span>
  {!viewerOpen&&list.length>1&&<HBSlideToggle paused={slideshow.paused} onClick={()=>slideshow.setPaused(v=>!v)}/> }
  <button aria-label="Previous photo" onClick={()=>move(-1)} disabled={list.length<2}>←</button>
  <button aria-label="Next photo" onClick={()=>move(1)} disabled={list.length<2}>→</button>
 </div>:null
 return <section className="hbPhoto">
  <div className="phNav"><a href="#home">{hb("0d246e1d03b38ad9","← Back to home")}</a><span>03 / 04</span></div>
  <h1><svg viewBox="0 0 700 140" preserveAspectRatio="none" aria-label="Photography"><text x="1" y="136" fontSize="155" textLength="696" lengthAdjust="spacingAndGlyphs">{hb("b9ff554a139a7668","PHOTOGRAPHY")}</text></svg><em>{hb("be2b861c927b76ed","The world through my lens.")}</em></h1>
  <div className="phTabs" aria-label="Photography categories">{cats.map(c=><button key={c} aria-pressed={c===cat} onClick={()=>selectCat(c)}>{c}</button>)}</div>
  {cat!=='All'&&albums.length>0&&<div className="phAlbumSection">
   <div className="phAlbumHeader"><strong>{cat} {hb("423812061613e2a2","albums")}</strong><span>{list.length} {list.length===1?'photo':'photos'}</span></div>
   <div className="phAlbums" aria-label={cat+' subfolders'}>
    <button aria-pressed={album===ALL} onClick={()=>selectAlbum(ALL)}>{hb("1a204ad50051374e","All albums")}</button>
    {categoryPhotos.some(p=>!p.folders.length)&&<button aria-pressed={album===DIRECT} onClick={()=>selectAlbum(DIRECT)}>{hb("2e77e09c7dae7699","General")}</button>}
    {albums.map(([key,parts])=><button key={key} aria-pressed={key===album} onClick={()=>selectAlbum(key)}>{parts.join(' / ')}</button>)}
   </div>
  </div>}
  {photo?<>
   <button ref={hero} data-hb-photo={photo.id} className="phHero" {...slideshow.hoverProps} {...swipe} onClick={openViewer} aria-label={'Expand '+photo.title}>
    <HBSlideImage src={photo.preview} fallback={photo.url} alt={photo.title}/><span aria-hidden="true">⤢</span>
   </button>
   {controls}
   <div className="phStrip">{visible.map((p,k)=><button key={p.id} data-hb-photo={p.id} aria-label={'Photo '+(offset+k+1)+': '+p.title} aria-pressed={offset+k===index} onClick={()=>{
    pick(offset+k);enlarge(false)
    hero.current?.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
   }}><PhotoImage key={p.url+'-thumbnail'} photo={p} mode="thumbnail" alt={p.title}/></button>)}</div>
   {pageCount>1&&<div className="phPagination" aria-label="Thumbnail pages">
    <button onClick={()=>changePage(-1)} disabled={page===0} aria-label="Previous group of photos">{hb("262a806060de9f9e","← Previous")}</button>
    <span>{offset+1}–{Math.min(offset+PAGE_SIZE,list.length)} {hb("3e3b3788edd4edc4","of")} {list.length}</span>
    <button onClick={()=>changePage(1)} disabled={page>=pageCount-1} aria-label="Next group of photos">{hb("5bfa98d5115aeda3","Next →")}</button>
   </div>}
  </>:<p className="phEmpty" role="status">{hb("9d2a8b8357cbd7df","No photos in this album.")}</p>}
  <dialog ref={box} onClose={closeViewer} aria-label="Photo viewer">
   {viewerOpen&&photo&&<div className="phScreen">
    <div className="phTools"><button onClick={()=>enlarge(!zoom)}>{zoom?'Fit':'Zoom 2×'}</button><button aria-label="Close" onClick={()=>box.current?.close()}>✕</button></div>
    <div key={photo.url} className={'phZoom'+(zoom?' enlarged':'')} {...swipe}>
     <PhotoImage key={photo.url+(zoom?'-original':'-viewer')} photo={photo} mode={zoom?'original':'preview'} alt={photo.title}/>
    </div>
    {controls}
   </div>}
  </dialog>
 </section>
}
