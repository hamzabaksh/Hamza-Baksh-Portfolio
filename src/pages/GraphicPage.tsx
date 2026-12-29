import {hb} from '../content'

import {useState,useRef} from 'react'
import './hbGallery.css'

const works = [
  {
    "name": hb("37f7489873c1872b","arovian landscape"),
    "category": "Logos",
    "shape": "Landscape",
    "src": hb("86337b1348179d3a","/images/hb-organized/Logos/Landscape/arovian-landscape-e0d1f12af4.png")
  },
  {
    "name": hb("aa899f4ab92834d3","arovian"),
    "category": "Logos",
    "shape": "Square",
    "src": hb("7f4f999f093170b7","/images/hb-organized/Logos/Square/arovian-b6564c9ff6.png")
  },
  {
    "name": hb("0c83f158beceb076","happy home"),
    "category": "Logos",
    "shape": "Square",
    "src": hb("3a74cf1910a7642b","/images/hb-organized/Logos/Square/happy-home-2bf98ab738.png")
  },
  {
    "name": hb("2870cfc8632b58fa","macro deal"),
    "category": "Logos",
    "shape": "Square",
    "src": hb("ce81c5f773d12c93","/images/hb-organized/Logos/Square/macro%20deal-3e65683086.png")
  },
  {
    "name": hb("056458880dc8f221","maryam logo"),
    "category": "Logos",
    "shape": "Square",
    "src": hb("09ccdcddbfaecc29","/images/hb-organized/Logos/Square/maryam-logo-b0b1b82f35.png")
  },
  {
    "name": hb("aa899f4ab92834d3","arovian"),
    "category": "Posters",
    "shape": "Landscape",
    "src": hb("bdb30081fa92e50f","/images/hb-organized/Posters/Landscape/arovian-ff27c80951.png")
  },
  {
    "name": hb("163d4806434b0c0a","maryam banner"),
    "category": "Banners",
    "shape": "Landscape",
    "src": hb("fe3a80db5491ddc1","/images/hb-organized/Banners/Landscape/maryam-banner-1894285a04.png")
  },
  {
    "name": hb("ff1e9fc56d81b877","arovian1"),
    "category": "Branding",
    "shape": "Portrait",
    "src": hb("205f0df5ffbd4507","/images/hb-organized/Branding/Portrait/arovian1-11a5226231.png")
  },
  {
    "name": hb("564fd5e1e7cd8455","arovian2"),
    "category": "Branding",
    "shape": "Portrait",
    "src": hb("982b9c0f1e513a68","/images/hb-organized/Branding/Portrait/arovian2-1dd659cbd2.png")
  },
  {
    "name": hb("bdbc6f563f1251b3","craft wu"),
    "category": "Branding",
    "shape": "Square",
    "src": hb("854161e0c653d9bd","/images/hb-organized/Branding/Square/craft-wu-f90e3d3ba0.png")
  },
  {
    "name": hb("5bb87433ea2bf28a","craft wu2"),
    "category": "Branding",
    "shape": "Square",
    "src": hb("709cfb2dfd37a216","/images/hb-organized/Branding/Square/craft-wu2-e6d1a0a725.png")
  },
  {
    "name": hb("1041f2c5bc95320f","maryam invites"),
    "category": "Branding",
    "shape": "Portrait",
    "src": hb("c89b1ec8d86616d1","/images/hb-organized/Branding/Portrait/maryam-invites-b359815cce.png")
  },
  {
    "name": hb("69209b81041174e2","zarqaft bahar"),
    "category": "Branding",
    "shape": "Portrait",
    "src": hb("d82489b9e57d4761","/images/hb-organized/Branding/Portrait/zarqaft-bahar-6d680afeb3.png")
  },
  {
    "name": hb("fb39de60aae304bf","Type Form System"),
    "category": "Typography",
    "shape": "Square",
    "src": hb("37854cb7ba9e50e2","/images/hb-organized/Typography/Square/graphic-c68bfa85ce.png")
  }
]

const categories = [
  'All','Logos','Posters','Banners',
  'Typography','Branding','Social Media','Other'
]

const shapes = [
  'Landscape','Portrait','Square','Ultra-wide','Unsorted'
]

export default function GraphicPage(){

 const [filter,setFilter]=useState('All')
 const [index,setIndex]=useState(0)
 const [zoom,setZoom]=useState(false)

 const dialog=useRef<HTMLDialogElement>(null)

 const list=works.filter(
   w=>filter==='All'||w.category===filter
 )

 const current=list[index]

 function move(step:number){
   setZoom(false)
   setIndex(i=>(i+step+list.length)%list.length)
 }

 return (
 <section className="hbGallery">

 <div className="gTop"><a href="#home">{hb("951e0967b89ac548","← Back to home")}</a><a className="hbIG" href={hb("b0d0c936227b1f98","https://www.instagram.com/hamzas_creative/")} target="_blank" rel="noopener noreferrer">{hb("7c1e7199d9d5e538","@hamzas_creative ↗")}</a><span>02 / 04</span></div>

 <h1>
   {hb("26c599e456536573","GRAPHIC")} <em>{hb("6af02e7ffc1a70b7","Design")}</em>
 </h1>

 <p>{hb("c356410d3409eb1b","Turning ideas into visual identities.")}</p>

 <div className="gFilters">
 {categories.filter(c=>
   c==='All'||works.some(w=>w.category===c)
 ).map(c=>(
   <button
     key={c}
     aria-pressed={filter===c}
     onClick={()=>{
       setFilter(c)
       setIndex(0)
     }}
   >
     {c}
   </button>
 ))}
 </div>

 {categories.slice(1).map(category=>
   shapes.map(shape=>{

     const items=list.filter(
       w=>w.category===category&&w.shape===shape
     )

     if(!items.length)return null

     const columns=
       shape==='Ultra-wide'?1:
       shape==='Landscape'?
       (category==='Logos'?3:2):
       category==='Logos'?4:3

     return (
       <section
         key={category+shape}
         className="artGroup"
       >

       <h2>
         {category}
         <span> / {shape}</span>
         <small> ({items.length})</small>
       </h2>

       <div className={'artGrid col'+columns}>

       {items.map(item=>(
         <button
           key={item.src}
           onClick={()=>{
             setIndex(list.indexOf(item))
             setZoom(false)
             dialog.current?.showModal()
           }}
         >
           <img
             src={item.src}
             alt={item.name}
             loading="lazy"
           />

           <div className="artCaption">
             {item.name}
             <span>↗</span>
           </div>

         </button>
       ))}

       </div>
       </section>
     )
   })
 )}

 <dialog
   ref={dialog}
   aria-label="Artwork preview"
   onKeyDown={e=>{
     if(e.key==='ArrowRight')move(1)
     if(e.key==='ArrowLeft')move(-1)
   }}
 >

 {current&&(
   <div className="artViewer">

     <button
       className="artClose"
       aria-label="Close"
       onClick={()=>dialog.current?.close()}
     >
       ×
     </button>

     <button
       key={current.src}
       aria-label="Toggle zoom"
       className={zoom?'artImage zoomed':'artImage'}
       onClick={()=>setZoom(!zoom)}
     >
       <img src={current.src} alt={current.name}/>
     </button>

     <div className="artNavigation">
       <button onClick={()=>move(-1)}>←</button>

       <span>
         {current.name} · {index+1}/{list.length}
       </span>

       <button onClick={()=>move(1)}>→</button>
     </div>

   </div>
 )}

 </dialog>

 </section>
 )
}
