import {useState,useMemo} from 'react'
import {gallery,designKey,galleryKey,displayPhoto,designKeys,photoKeys} from './gallery'
import {projectKey,getProjects,projectFields} from './projects'
import {filmKey,getFilms,filmFields} from './films'
import fields from './fields.json'
import type {Values} from './content'

type Asset={title:string;url:string;where:string;video:boolean;cover:string}
function assets(v:Values){
 const map=new Map<string,Asset>()
 function add(title:string,url:string,where:string,video=false,cover=url){
  if(!url||map.has(url))return
  map.set(url,{title,url,where,video,cover})
 }
 for(const design of [false,true])for(const item of gallery(v,design).items)add(item.title,item.url,(design?'Graphic Design':'Photography')+' / '+item.folder,false,displayPhoto(item).thumb)
 for(const f of getFilms(v)){
  add(f.title,f.video,'Films / '+f.cat,true,f.poster)
  add(f.title+' poster',f.poster,'Films')
 }
 for(const p of getProjects(v)){
  add(p.name+' logo',p.logo,'Development')
  add(p.name+' cover',p.cover,'Development')
  for(const page of p.pages)add(p.name+' · '+page.label,page.src,'Development')
 }
 for(const [k,f] of Object.entries(fields)){
  if(f.kind==='Image'&&!photoKeys.has(k)&&!designKeys.has(k)&&!filmFields.has(k)&&!projectFields.has(k))add(f.label,v[k]??f.v,f.page)
 }
 return [...map.values()]
}
export default function MediaLibrary({data,query,kind,change,tell}:{data:Values;query:string;kind:string;change:(key:string,v:string)=>void;tell:(s:string)=>void}){
 const [id,set]=useState(''),[target,choose]=useState('')
 const all=useMemo(()=>assets(data),[data])
 const items=all.filter(x=>(kind==='All'||kind===(x.video?'Video':'Image'))&&(x.title+' '+x.where).toLowerCase().includes(query.toLowerCase()))
 const asset=items.find(x=>x.url===id)||items[0]
 if(!asset)return <section>No matching media. Try All or clear search.</section>
 const options:{name:string;apply:()=>void}[]=[]
 const project=getProjects(data),films=getFilms(data)
 function save(key:string,value:unknown){
  const text=JSON.stringify(value)
  if(import.meta.env.VITE_HB_PROJECT&&new Blob([JSON.stringify({...data,[key]:text})]).size>960000)return tell('Too large to save.')
  change(key,text)
 }
 if(!asset.video){
  for(const design of [false,true]){
   const g=gallery(data,design)
   for(const folder of g.folders)options.push({name:(design?'Design':'Photo')+' / '+folder,apply:()=>{
    if(g.items.some(x=>x.folder===folder&&x.url===asset.url))return tell('Already in this folder')
    save(design?designKey:galleryKey,{...g,items:[{id:crypto.randomUUID(),title:asset.title,url:asset.url,folder},...g.items]})
   }})
  }
  project.forEach(p=>{for(const key of ['cover','logo'])options.push({name:p.name+' / '+key,apply:()=>save(projectKey,project.map(x=>x===p?{...p,[key]:asset.url}:x))})})
 }
 films.forEach(f=>options.push({name:f.title+(asset.video?' / video':' / thumbnail'),apply:()=>save(filmKey,films.map(x=>x===f?{...x,[asset.video?'video':'poster']:asset.url}:x))}))
 return <section className="hbManage" id="hb-library">
 <b>Media library · {items.length}</b><small>Media referenced by this portfolio and draft. Select a thumbnail to reuse a file.</small>
 {asset.video?<video controls preload="metadata" key={asset.url} src={asset.url} poster={asset.cover}/>:<img alt={asset.title} src={asset.url}/>}
 <b>{asset.title}</b><small>{asset.where}</small>
 <select aria-label="Use media in" value={target} onChange={e=>choose(e.target.value)}><option value="">Choose destination</option>{options.map((o,i)=><option key={i} value={String(i)}>{o.name}</option>)}</select>
 <button className="primary" disabled={!target||!options[Number(target)]} onClick={()=>{const o=options[Number(target)];if(o&&confirm('Use '+asset.title+' in '+o.name+'?')){o.apply();choose('')}}}>Use selected media</button>
 <div className="pmGrid">{items.map(x=><button key={x.url} title={x.title} aria-label={x.title} aria-pressed={x===asset} onClick={()=>{set(x.url);choose('')}}><img loading="lazy" alt={x.title} src={x.cover}/>{x.video&&<span style={{position:'absolute',left:4,bottom:4,color:'white',background:'black'}}>▶</span>}</button>)}</div></section>
}
