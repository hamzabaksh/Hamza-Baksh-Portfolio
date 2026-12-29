import {hb} from '../content'
import {useRef,useState} from 'react'
import {X,ArrowUpRight,ChevronLeft,ChevronRight} from 'lucide-react'
import './hbDevV4.css'
type Project={name:string,category:string,desc:string,url:string,logo:string,pages:{src:string,label:string,mobile:boolean}[]}
const projects:Project[]=[
  {
    "name": hb("66d3da7f6ad6cf6a","AquaMotion AI"),
    "category": "AI",
    "desc": hb("e9e0a200d69fa8c4","Review swimming footage, study stroke technique and compare training sessions."),
    "url": hb("94ddcb5ffd4ca31a","https://aquamotion.ai.studio/"),
    "logo": hb("0fb2c55ff3c1f462","/images/ui-ux/aquamotion-ai/desktop/logo.png"),
    "pages": [
      {
        "src": hb("14ea0887ecd93f5d","/images/ui-ux/aquamotion-ai/desktop/home.png"),
        "label": "home",
        "mobile": false
      },
      {
        "src": hb("44344a6e602b1dec","/images/ui-ux/aquamotion-ai/desktop/dashboard.png"),
        "label": "dashboard",
        "mobile": false
      },
      {
        "src": hb("62116c931e46d2e6","/images/ui-ux/aquamotion-ai/desktop/analysis.png"),
        "label": "analysis",
        "mobile": false
      }
    ]
  },
  {
    "name": hb("cef5f73e5f160789","Arovian"),
    "category": "Websites",
    "desc": hb("422fb6b03241d8a5","A fragrance storefront for AL-AROVIAN. Explore the collection and individual perfumes."),
    "url": hb("de265e06e11987e2","https://al-arovian-in.lovable.app/"),
    "logo": hb("fcc949c2eed0f9a4","/images/ui-ux/al-arovian/desktop/logo.png"),
    "pages": [
      {
        "src": hb("64b749008206746e","/images/ui-ux/al-arovian/desktop/home.png"),
        "label": "home",
        "mobile": false
      },
      {
        "src": hb("d32b545a5aaabbc6","/images/ui-ux/al-arovian/desktop/collection.png"),
        "label": "collection",
        "mobile": false
      },
      {
        "src": hb("bc5bda4693645031","/images/ui-ux/al-arovian/desktop/story.png"),
        "label": "story",
        "mobile": false
      }
    ]
  },
  {
    "name": hb("80cb881c2a60603d","Zarqaft"),
    "category": "Apps",
    "desc": hb("4ca259ef5ed88bad","A closer look at the Zarqaft mobile app and its interface."),
    "url": hb("f10703ea614e268a","https://zarqaft-store.ai.studio/"),
    "logo": hb("aca6bb95d3565c09","/images/ui-ux/zarqaft/desktop/logo.png"),
    "pages": [
      {
        "src": hb("ad889599b37acf17","/images/ui-ux/zarqaft/desktop/home.png"),
        "label": "home",
        "mobile": true
      },
      {
        "src": hb("ed9ed179b2d31b0c","/images/ui-ux/zarqaft/desktop/product.png"),
        "label": "product",
        "mobile": true
      },
      {
        "src": hb("c7addac0690066c9","/images/ui-ux/zarqaft/desktop/shop.png"),
        "label": "shop",
        "mobile": true
      }
    ]
  },
  {
    "name": hb("96dc8e99b0a0b942","JeewanSetu AI"),
    "category": "AI",
    "desc": hb("6fddcfeef6c221ed","A multilingual life insurance assistant concept for rural India, with voice and text guidance."),
    "url": "",
    "logo": hb("9a192b939115448d","/images/ui-ux/jeewansetu-ai/desktop/logo.png"),
    "pages": [
      {
        "src": hb("f9908ffe53b5b649","/images/ui-ux/jeewansetu-ai/desktop/home.png"),
        "label": "home",
        "mobile": false
      },
      {
        "src": hb("44e9be3787d80bd1","/images/ui-ux/jeewansetu-ai/desktop/home.webp"),
        "label": "home",
        "mobile": false
      },
      {
        "src": hb("98d6b1662afb18e6","/images/ui-ux/jeewansetu-ai/desktop/ai-assistant.png"),
        "label": "ai assistant",
        "mobile": false
      },
      {
        "src": hb("7b7dd4a50b605db4","/images/ui-ux/jeewansetu-ai/desktop/ai-assistant.webp"),
        "label": "ai assistant",
        "mobile": false
      },
      {
        "src": hb("b3b9a888188eba28","/images/ui-ux/jeewansetu-ai/desktop/help.png"),
        "label": "help",
        "mobile": false
      },
      {
        "src": hb("d04b1b959a64592f","/images/ui-ux/jeewansetu-ai/desktop/understand-insurance.webp"),
        "label": "understand insurance",
        "mobile": false
      }
    ]
  },
  {
    "name": hb("3c03d2c695182ff6","Gahana Puzzle"),
    "category": "Games",
    "desc": hb("f8bd304c10236225","Recognise patterns and solve visual puzzles across 20 levels."),
    "url": hb("168cdab040e81c49","https://gahana-puzzle.netlify.app/"),
    "logo": hb("5d37300b5de29b83","/images/ui-ux/gahanapuzzle/desktop/logo.png"),
    "pages": [
      {
        "src": hb("f42a6be5c35783be","/images/ui-ux/gahanapuzzle/desktop/home.png"),
        "label": "home",
        "mobile": false
      },
      {
        "src": hb("cf5cbc108fea98af","/images/ui-ux/gahanapuzzle/desktop/level-map.png"),
        "label": "level map",
        "mobile": false
      },
      {
        "src": hb("b0a9a59f852a3a69","/images/ui-ux/gahanapuzzle/desktop/complete-level.png"),
        "label": "complete level",
        "mobile": false
      },
      {
        "src": hb("aaddb3c42fe5ae99","/images/ui-ux/gahanapuzzle/desktop/play.png"),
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
 <div className="crumb"><a href="#home">{hb("a191fcbd8baa9394","← Back to home")}</a><span>01 / 04</span></div>
 <h1><svg viewBox="0 0 900 145" preserveAspectRatio="none" aria-label="Development"><text x="0" y="141" fontSize="160" textLength="896" lengthAdjust="spacingAndGlyphs">{hb("327f398a7a16dae9","DEVELOPMENT")}</text></svg><em>{hb("338da66bbbd5c163","& AI")}</em></h1>
 <p className="strap">{hb("04c2d1f20865e702","From ideas to interactive experiences.")}</p>
 <div className="dvTools"><div className="filters">{['All','Websites','Apps','AI','Games'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>select(f)}>{f}</button>)}</div>
 <strong aria-live="polite"><span>0{list.length}</span> {list.length===1?'PROJECT':'PROJECTS'}</strong></div>
 <div className={'dvGrid '+(list.length===5?'dvAll':'')}>{list.map(p=><button key={p.name} className="dvCard" onClick={()=>show(p)} aria-label={'View project: '+p.name}>
 <span aria-hidden="true" className={'dvCover dvPic'+projects.indexOf(p)}><span/></span>
 <span className="dvCaption"><Logo p={p}/><span className="dvLabel"><strong>{p.name}</strong><small>{captions[p.name] ?? p.desc}</small></span><span className="dvArrow"><ArrowUpRight/></span></span></button>)}</div>
 <dialog ref={dialog} aria-label={item.name} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
 <div className="dvPanel"><div className="dvBar dvTop"><b>{hb("d92cb508cf1e5e52","Project overview /")} {item.category}</b><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
 <div className="dvBody"><div className="dvInfo"><Logo p={item}/><h2>{item.name}</h2><p>{item.desc}</p>
 {item.url&&<a href={item.url} target="_blank" rel="noreferrer">{item.category==='Games'?'Play game':'Visit website'} <ArrowUpRight/></a>}
 </div><Gallery key={item.name} p={item}/></div></div>
 </dialog></section>
}
