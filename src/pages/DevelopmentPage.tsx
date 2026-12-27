import {useRef,useState} from 'react'
import {X,ArrowUpRight,ChevronLeft,ChevronRight} from 'lucide-react'
import './hbDevV4.css'
type Project={name:string,category:string,desc:string,url:string,logo:string,pages:{src:string,label:string,mobile:boolean}[]}
const projects:Project[]=[
  {
    "name": "AquaMotion AI",
    "category": "AI",
    "desc": "Review swimming footage, study stroke technique and compare training sessions.",
    "url": "https://aquamotion.ai.studio/",
    "logo": "/images/ui-ux/aquamotion-ai/desktop/logo.png",
    "pages": [
      {
        "src": "/images/ui-ux/aquamotion-ai/desktop/home.png",
        "label": "home",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/aquamotion-ai/desktop/dashboard.png",
        "label": "dashboard",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/aquamotion-ai/desktop/analysis.png",
        "label": "analysis",
        "mobile": false
      }
    ]
  },
  {
    "name": "Arovian",
    "category": "Websites",
    "desc": "A fragrance storefront for AL-AROVIAN. Explore the collection and individual perfumes.",
    "url": "https://al-arovian-in.lovable.app/",
    "logo": "/images/ui-ux/al-arovian/desktop/logo.png",
    "pages": [
      {
        "src": "/images/ui-ux/al-arovian/desktop/home.png",
        "label": "home",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/al-arovian/desktop/collection.png",
        "label": "collection",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/al-arovian/desktop/story.png",
        "label": "story",
        "mobile": false
      }
    ]
  },
  {
    "name": "Zarqaft",
    "category": "Apps",
    "desc": "A closer look at the Zarqaft mobile app and its interface.",
    "url": "https://zarqaft-store.ai.studio/",
    "logo": "/images/ui-ux/zarqaft/desktop/logo.png",
    "pages": [
      {
        "src": "/images/ui-ux/zarqaft/desktop/home.png",
        "label": "home",
        "mobile": true
      },
      {
        "src": "/images/ui-ux/zarqaft/desktop/product.png",
        "label": "product",
        "mobile": true
      },
      {
        "src": "/images/ui-ux/zarqaft/desktop/shop.png",
        "label": "shop",
        "mobile": true
      }
    ]
  },
  {
    "name": "JeewanSetu AI",
    "category": "AI",
    "desc": "A multilingual life insurance assistant concept for rural India, with voice and text guidance.",
    "url": "",
    "logo": "/images/ui-ux/jeewansetu-ai/desktop/logo.png",
    "pages": [
      {
        "src": "/images/ui-ux/jeewansetu-ai/desktop/home.png",
        "label": "home",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/jeewansetu-ai/desktop/home.webp",
        "label": "home",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/jeewansetu-ai/desktop/ai-assistant.png",
        "label": "ai assistant",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/jeewansetu-ai/desktop/ai-assistant.webp",
        "label": "ai assistant",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/jeewansetu-ai/desktop/help.png",
        "label": "help",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/jeewansetu-ai/desktop/understand-insurance.webp",
        "label": "understand insurance",
        "mobile": false
      }
    ]
  },
  {
    "name": "Gahana Puzzle",
    "category": "Games",
    "desc": "Recognise patterns and solve visual puzzles across 20 levels.",
    "url": "https://gahana-puzzle.netlify.app/",
    "logo": "/images/ui-ux/gahanapuzzle/desktop/logo.png",
    "pages": [
      {
        "src": "/images/ui-ux/gahanapuzzle/desktop/home.png",
        "label": "home",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/gahanapuzzle/desktop/level-map.png",
        "label": "level map",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/gahanapuzzle/desktop/complete-level.png",
        "label": "complete level",
        "mobile": false
      },
      {
        "src": "/images/ui-ux/gahanapuzzle/desktop/play.png",
        "label": "play",
        "mobile": false
      }
    ]
  }
]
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
 {n>1&&<div className="dvStrip">{p.pages.map((s,j)=><button key={s.src} aria-label={'Show '+s.label} aria-pressed={j===i} onClick={()=>{zoom(false);set(j)}}><img loading="lazy" src={s.src} alt=""/></button>)}</div>}
 </div>
}
export default function DevelopmentPage(){
 const [filter,select]=useState('All')
 const [item,open]=useState(projects[0])
 const dialog=useRef<HTMLDialogElement>(null)
 const list=projects.filter(p=>filter==='All'||p.category===filter)
 function show(p:Project){open(p);dialog.current?.showModal();if(dialog.current)dialog.current.scrollTop=0}
 return <section className="hbDev">
 <div className="crumb"><a href="#home">← Back to home</a><span>01 / 04</span></div>
 <h1><svg viewBox="0 0 900 145" preserveAspectRatio="none" aria-label="Development"><text x="0" y="141" fontSize="160" textLength="896" lengthAdjust="spacingAndGlyphs">DEVELOPMENT</text></svg><em>&amp; AI</em></h1>
 <p className="strap">From ideas to interactive experiences.</p>
 <div className="dvTools"><div className="filters">{['All','Websites','Apps','AI','Games'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>select(f)}>{f}</button>)}</div>
 <strong aria-live="polite"><span>0{list.length}</span> {list.length===1?'PROJECT':'PROJECTS'}</strong></div>
 <div className={'dvGrid '+(list.length===5?'dvAll':'')}>{list.map(p=><button key={p.name} className="dvCard" onClick={()=>show(p)} aria-label={'View project: '+p.name}>
 <span aria-hidden="true" className={'dvCover dvPic'+projects.indexOf(p)}><span/></span>
 <span className="dvCaption"><Logo p={p}/><span className="dvLabel"><strong>{p.name}</strong><small>{captions[p.name] ?? p.desc}</small></span><span className="dvArrow"><ArrowUpRight/></span></span></button>)}</div>
 <dialog ref={dialog} aria-label={item.name} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
 <div className="dvPanel"><div className="dvBar dvTop"><b>Project overview / {item.category}</b><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
 <div className="dvBody"><div className="dvInfo"><Logo p={item}/><h2>{item.name}</h2><p>{item.desc}</p>
 {item.url&&<a href={item.url} target="_blank" rel="noreferrer">{item.category==='Games'?'Play game':'Visit website'} <ArrowUpRight/></a>}
 </div><Gallery key={item.name} p={item}/></div></div>
 </dialog></section>
}
