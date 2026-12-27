
import {useState,useRef} from 'react'
import './hbGallery.css'

const works = [
  {
    "name": "arovian landscape",
    "category": "Logos",
    "shape": "Landscape",
    "src": "/images/hb-organized/Logos/Landscape/arovian-landscape-e0d1f12af4.png"
  },
  {
    "name": "arovian",
    "category": "Logos",
    "shape": "Square",
    "src": "/images/hb-organized/Logos/Square/arovian-b6564c9ff6.png"
  },
  {
    "name": "happy home",
    "category": "Logos",
    "shape": "Square",
    "src": "/images/hb-organized/Logos/Square/happy-home-2bf98ab738.png"
  },
  {
    "name": "macro deal",
    "category": "Logos",
    "shape": "Square",
    "src": "/images/hb-organized/Logos/Square/macro%20deal-3e65683086.png"
  },
  {
    "name": "maryam logo",
    "category": "Logos",
    "shape": "Square",
    "src": "/images/hb-organized/Logos/Square/maryam-logo-b0b1b82f35.png"
  },
  {
    "name": "arovian",
    "category": "Posters",
    "shape": "Landscape",
    "src": "/images/hb-organized/Posters/Landscape/arovian-ff27c80951.png"
  },
  {
    "name": "maryam banner",
    "category": "Banners",
    "shape": "Landscape",
    "src": "/images/hb-organized/Banners/Landscape/maryam-banner-1894285a04.png"
  },
  {
    "name": "arovian1",
    "category": "Branding",
    "shape": "Portrait",
    "src": "/images/hb-organized/Branding/Portrait/arovian1-11a5226231.png"
  },
  {
    "name": "arovian2",
    "category": "Branding",
    "shape": "Portrait",
    "src": "/images/hb-organized/Branding/Portrait/arovian2-1dd659cbd2.png"
  },
  {
    "name": "craft wu",
    "category": "Branding",
    "shape": "Square",
    "src": "/images/hb-organized/Branding/Square/craft-wu-f90e3d3ba0.png"
  },
  {
    "name": "craft wu2",
    "category": "Branding",
    "shape": "Square",
    "src": "/images/hb-organized/Branding/Square/craft-wu2-e6d1a0a725.png"
  },
  {
    "name": "maryam invites",
    "category": "Branding",
    "shape": "Portrait",
    "src": "/images/hb-organized/Branding/Portrait/maryam-invites-b359815cce.png"
  },
  {
    "name": "zarqaft bahar",
    "category": "Branding",
    "shape": "Portrait",
    "src": "/images/hb-organized/Branding/Portrait/zarqaft-bahar-6d680afeb3.png"
  },
  {
    "name": "Type Form System",
    "category": "Typography",
    "shape": "Square",
    "src": "/images/hb-organized/Typography/Square/graphic-c68bfa85ce.png"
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

 <div className="gTop"><a href="#home">← Back to home</a><a className="hbIG" href="https://www.instagram.com/hamzas_creative/" target="_blank" rel="noopener noreferrer">@hamzas_creative ↗</a><span>02 / 04</span></div>

 <h1>
   GRAPHIC <em>Design</em>
 </h1>

 <p>Turning ideas into visual identities.</p>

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
