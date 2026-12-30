import {hb} from '../content'
import {useRef,useState} from 'react'
import {X,ArrowUpRight,ChevronLeft,ChevronRight} from 'lucide-react'
import './hbDevV4.css'
import {getProjects,type Project,safeLink} from '../projects'
import {values} from '../content'
const projects=getProjects(values).sort((a,b)=>Number(b.featured)-Number(a.featured))
const captions:Record<string,string>={
 'AquaMotion AI':'Analyse swim strokes and track progress.',
 'Arovian':'Explore a collection of Arabian perfumes.',
 'Zarqaft':'Shop modest fashion on mobile.',
 'JeewanSetu AI':'Life insurance guidance in your language.',
 'Gahana Puzzle':'Solve patterns across 20 levels.'
}
function Logo({p}:{p:Project}){
 return <span className="dvLogo">{p.logo?<img src={p.logo} alt=""/>:p.name[0]}</span>
}
function Gallery({p}:{p:Project}){
 const [i,set]=useState(0)
 const [large,zoom]=useState(false)
 const n=p.pages.length, page=p.pages[i]
 function go(step:number){zoom(false);set(k=>(k+step+n)%n)}
 if(!page)return <div className="dvEmpty"><Logo p={p}/></div>
 return <div className="dvGallery" onKeyDown={e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)}}>
 <div className="dvBar"><b aria-live="polite">{i+1} / {n} · {page.label}</b>
 {n>1&&<><button aria-label="Previous screen" onClick={()=>go(-1)}><ChevronLeft/></button><button aria-label="Next screen" onClick={()=>go(1)}><ChevronRight/></button></>}</div>
 <button key={page.src} className={'dvStage '+(large?'dvZoom':'')} aria-label={large?'Fit screen':'Enlarge screen'} onClick={()=>zoom(!large)}><img src={page.src} alt={p.name+' — '+page.label}/></button>
 {n>1&&<div className="dvStrip">{p.pages.map((s,j)=><button key={s.src+j} aria-label={'Show '+s.label} aria-pressed={j===i} onClick={()=>{zoom(false);set(j)}}><img loading="lazy" src={s.src} alt=""/></button>)}</div>}
 </div>
}
export default function DevelopmentPage(){
 const [filter,select]=useState('All')
 const [item,open]=useState(projects[0])
 const dialog=useRef<HTMLDialogElement>(null)
 const list=projects.filter(p=>filter==='All'||p.category===filter)
 function show(p:Project){open(p);dialog.current?.showModal();if(dialog.current)dialog.current.scrollTop=0}
 return <section className="hbDev">
 <div className="crumb"><a href="#home">{hb("a191fcbd8baa9394","← Back to home")}</a><span>01 / 04</span></div>
 <h1><svg viewBox="0 0 900 145" preserveAspectRatio="none" aria-label="Development"><text x="0" y="141" fontSize="160" textLength="896" lengthAdjust="spacingAndGlyphs">{hb("327f398a7a16dae9","DEVELOPMENT")}</text></svg><em>{hb("338da66bbbd5c163","& AI")}</em></h1>
 <p className="strap">{hb("04c2d1f20865e702","From ideas to interactive experiences.")}</p>
 <div className="dvTools"><div className="filters">{['All','Websites','Apps','AI','Games'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>select(f)}>{f}</button>)}</div>
 <strong aria-live="polite"><span>{String(list.length).padStart(2,'0')}</span> {list.length===1?'PROJECT':'PROJECTS'}</strong></div>
 <div className={'dvGrid '+(list.length===5?'dvAll':'')}>{list.map(p=><button key={p.id} data-hb-project={p.id} className="dvCard" onClick={()=>show(p)} aria-label={'View project: '+p.name}>
 <span aria-hidden="true" className={'dvCover dvPic'+p.original}>{p.cover||p.original<0?(p.cover||p.pages[0]?.src||p.logo?<img style={{width:'100%',height:'100%',position:'absolute',objectFit:'cover'}} src={p.cover||p.pages[0]?.src||p.logo} alt=""/>:<b>{p.name}</b>):<span/>}</span>
 <span className="dvCaption"><Logo p={p}/><span className="dvLabel"><strong>{p.name}</strong><small>{p.featured?'★ ':''}{p.caption|| (Object.hasOwn(captions,p.name)?captions[p.name]:p.desc)}</small></span><span className="dvArrow"><ArrowUpRight/></span></span></button>)}</div>
 <dialog ref={dialog} aria-label={item.name} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
 <div className="dvPanel"><div className="dvBar dvTop"><b>{hb("d92cb508cf1e5e52","Project overview /")} {item.category}</b><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
 <div className="dvBody"><div className="dvInfo"><Logo p={item}/><h2>{item.name}</h2><p>{item.desc}</p>
 {safeLink(item.url)&&<a href={item.url} target="_blank" rel="noreferrer">{item.category==='Games'?'Play game':'Visit website'} <ArrowUpRight/></a>}
 </div><Gallery key={item.id} p={item}/></div></div>
 </dialog></section>
}
