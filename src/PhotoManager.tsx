import {useState,useEffect,useMemo,useRef} from 'react'
import {gallery,designKey,galleryKey,initialUrl,displayPhoto,type Item,type Gallery} from './gallery'
import type {Values} from './content'
import './photoManager.css'

type Props={design?:boolean;data:Values;selected:string;clear:()=>void;query:string;local:boolean
 run:(fn:()=>Promise<void>)=>Promise<void>;tell:(s:string)=>void
 upload:(f:File)=>Promise<string>;update:(text:string)=>void}
const inside=(path:string,folder:string)=>path===folder||path.startsWith(folder+'/')
const accept='image/jpeg,image/png,image/webp,image/avif,image/gif'
export default function PhotoManager({design=false,data,selected,clear,query,local,run,tell,upload,update}:Props){
 const noun=design?'design':'photo'
 const prefix=noun+':'
 const g=useMemo(()=>gallery(data,design),[data,design])
 const {folders,items}=g
 const [path,choose]=useState(''),[active,focus]=useState(''),[progress,show]=useState('')
 const folder=folders.includes(path)?path:''
 const visible=items.filter(i=>(!folder||inside(i.folder,folder))&&(i.title+' '+i.folder).toLowerCase().includes(query.trim().toLowerCase()))
 const current=visible.find(i=>i.id===active)??visible[0]
 useEffect(()=>{
  if(!selected.startsWith(prefix))return
  const item=items.find(i=>i.id===selected.slice(prefix.length))
  if(item){choose(item.folder);focus(item.id)}
  clear()
 },[selected,items,clear,prefix])
 function apply(next:Gallery){
  const text=JSON.stringify(next)
  if(!local&&new Blob([JSON.stringify({...data,[design?designKey:galleryKey]:text})]).size>960000){
   tell('Draft too large. Remove items before adding more.');return false
  }
  update(text);return true
 }
 function edit(changes:Partial<Item>){
  if(current)apply({...g,items:items.map(i=>i.id===current.id?{...i,...changes}:i)})
 }
 function name(mode:'new'|'child'|'rename'){
  const parent=mode==='child'?folder:mode==='rename'?folder.split('/').slice(0,-1).join('/'):''
  const input=prompt(mode==='rename'?'Rename folder':parent?'New subfolder in '+parent:(design?'New design category':'New photography category'),mode==='rename'?folder.split('/').pop():'')?.trim()
  if(!input)return
  const target=parent?parent+'/'+input:input
  if(target===folder&&mode==='rename')return
  if(input.length>48||/[\\/]/.test(input)||/^(all|general|all albums)$/i.test(input)||folders.some(f=>f!==folder&&f.toLowerCase()===target.toLowerCase()||mode!=='rename'&&f.toLowerCase()===target.toLowerCase()))return alert('Choose a unique name under 49 characters without slashes or reserved labels.')
  const rename=(s:string)=>inside(s,folder)?target+s.slice(folder.length):s
  if(apply(mode==='rename'?{folders:folders.map(rename),items:items.map(i=>({...i,folder:rename(i.folder)}))}:{...g,folders:[...folders,target]})){
   choose(target);focus('')
  }
 }
 function reorder(from:string,to:string){
  const next=[...items],a=items.findIndex(i=>i.id===from),b=items.findIndex(i=>i.id===to)
  if(a<0||b<0||a===b)return
  next.splice(b,0,...next.splice(a,1));apply({...g,items:next});focus(from)
 }
 function batch(files:File[],replace=false){
  if(!files.length||(!folder&&!replace))return
  if(files.length>20||files.some(f=>!accept.split(',').includes(f.type)||!f.size||f.size>10*1024*1024))return alert('Choose up to 20 JPG, PNG, WebP, AVIF or GIF files. Maximum 10 MB each.')
  void run(async()=>{
   const added:Item[]=[],failed:string[]=[]
   try{
    for(const [n,file] of files.entries()){
     const status='Uploading '+(n+1)+' / '+files.length
     show(status);tell(status)
     try{
      const url=await upload(file)
      if(replace){edit({url});return}
      added.push({id:crypto.randomUUID(),folder,title:file.name.replace(/\.[^.]+$/,'').slice(0,100),url})
     }catch(e){failed.push(file.name+' — '+String(e))}
    }
    if(added.length&&apply({...g,items:[...added,...items]}))focus(added[0].id)
    if(failed.length)tell(added.length+' added, '+failed.length+' failed. '+failed[0])
   }finally{show('')}
  })
 }
 const index=visible.indexOf(current)
 const preview=useRef<HTMLElement>(null)
 function reveal(){
  const card=preview.current
  const panel=card?.closest('aside')
  if(!panel||!card)return
  const top=panel.getBoundingClientRect().top+(panel.querySelector('.tools')?.getBoundingClientRect().height||0)+6
  const offset=card.getBoundingClientRect().top-top
  if(offset<0||card.getBoundingClientRect().bottom>panel.getBoundingClientRect().bottom)panel.scrollTop+=offset
 }
 useEffect(()=>{
  if(!active)return
  const id=requestAnimationFrame(reveal)
  return ()=>cancelAnimationFrame(id)
 },[active])
 return <section className="photoManager" id="hb-photos">
  <div className="pmHead"><b>{design?'Design library':'Photo library'}</b><small>{visible.length} / {items.length}</small></div>
  <select aria-label={design?'Design folder':'Photo folder'} value={folder} onChange={e=>{choose(e.target.value);focus('')}}>
   <option value="">All {noun}s</option>{folders.map(f=><option key={f} value={f}>{f.replaceAll('/',' / ')}</option>)}
  </select>
  <div className="pmRow"><button onClick={()=>name('new')}>{design?'+ New category':'+ New folder'}</button>
  {folder&&<><button onClick={()=>name('child')}>{design?'+ New folder':'+ Subfolder'}</button><button onClick={()=>name('rename')}>Rename</button>
  <button className="danger" onClick={()=>{
   const count=items.filter(i=>inside(i.folder,folder)).length
   if(confirm('Remove '+folder+', its subfolders and '+count+' '+noun+'s from the gallery? Source files stay stored.')){
    if(apply({folders:folders.filter(f=>!inside(f,folder)),items:items.filter(i=>!inside(i.folder,folder))}))choose('')
   }
  }}>Delete folder</button></>}</div>
  {folder?<label className="pmAdd">{progress||'+ Add '+noun+'s'}<input aria-label={design?'Add designs':'Add photos'} multiple type="file" accept={accept} onChange={e=>{batch(Array.from(e.target.files||[]));e.target.value=''}}/></label>:<small>Select or create a folder to upload {noun}s.</small>}
  <small>{folder?'Upload destination • '+folder+' · Up to 20 at once. Empty folders stay private.':'Drag to reorder within a group, or use the arrows below.'}</small>
  {current&&<figure ref={preview} className="pmSelected" aria-label={design?'Selected design':'Selected photo'}>
   <div className="pmStage">
    <img key={current.id+current.url} src={displayPhoto(current).preview} alt={current.title}
     onError={e=>{const img=e.currentTarget;if(img.getAttribute('src')!==current.url)img.src=current.url}}/>
    <span>{index+1} / {visible.length}</span>
   </div>
   <figcaption aria-live="polite"><b>{current.title}</b><small>{current.folder.split('/').join(' › ')}</small></figcaption>
  </figure>}
  {visible.length>0?<div className="pmGrid">{visible.map(i=><button key={i.id} aria-label={i.title} title={i.title} aria-pressed={current?.id===i.id} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',i.id)} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();reorder(e.dataTransfer.getData('text/plain'),i.id)}} onClick={()=>{focus(i.id);reveal()}}>
   <img draggable={false} loading="lazy" src={displayPhoto(i).thumb} alt={i.title}/></button>)}</div>:<p>{query?'No matches. Clear the search to see all items.':'No '+noun+'s in this folder yet.'}</p>}
  {current&&<>
   <div className="pmRow"><small>Reorder</small>
    <button disabled={!index} onClick={()=>reorder(current.id,visible[index-1].id)}>← Earlier</button>
    <button disabled={index===visible.length-1} onClick={()=>reorder(current.id,visible[index+1].id)}>Later →</button></div>
   <div className="pmRow"><button onClick={()=>{const title=prompt((design?'Design title':'Photo title'),current.title)?.trim();if(title)edit({title:title.slice(0,100)})}}>Rename {noun}</button>
   <label className="pmAdd">Replace<input aria-label={design?'Replace design':'Replace photo'} type="file" accept={accept} onChange={e=>{batch(Array.from(e.target.files||[]),true);e.target.value=''}}/></label>
   <button className="danger" onClick={()=>{if(confirm('Remove '+current.title+' from the gallery? Source file stays stored.'))apply({...g,items:items.filter(i=>i.id!==current.id)})}}>Delete {noun}</button></div>
   {initialUrl(current.id)&&initialUrl(current.id)!==current.url&&<button onClick={()=>edit({url:initialUrl(current.id)!})}>Reset to original image</button>}
   <label>Move to<select aria-label="Move to" value={current.folder} onChange={e=>{edit({folder:e.target.value});choose(e.target.value);focus(current.id)}}>{folders.map(f=><option key={f}>{f}</option>)}</select></label>
  </>}
 </section>
}
