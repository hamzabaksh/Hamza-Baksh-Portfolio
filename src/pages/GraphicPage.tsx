import {hb} from '../content'

import {useState,useRef} from 'react'
import './hbGallery.css'

import {values} from '../content'
import {gallery,displayPhoto} from '../gallery'
const works=gallery(values,true).items.map(item=>{
 const [category,...parts]=item.folder.split('/')
 return {id:item.id,name:item.title,category,shape:parts.join(' / '),src:item.url,cover:displayPhoto(item).preview}
})
const categories=['All',...new Set(works.map(w=>w.category))]
const shapes=[...new Set(works.map(w=>w.shape))]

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

 {!works.length&&<p>No designs yet.</p>}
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
         key={JSON.stringify([category,shape])}
         className="artGroup"
       >

       <h2>
         {category}
         {shape&&<span> / {shape}</span>}
         <small> ({items.length})</small>
       </h2>

       <div className={'artGrid col'+columns}>

       {items.map(item=>(
         <button
           key={item.id} data-hb-design={item.id}
           onClick={()=>{
             setIndex(list.indexOf(item))
             setZoom(false)
             dialog.current?.showModal()
           }}
         >
           <img
             src={item.cover}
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
