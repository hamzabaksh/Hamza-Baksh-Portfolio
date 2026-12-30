import {useEffect,useState} from 'react'
import {getFilms,filmKey,filmFields,type Film} from './films'
import {swap,pack,type Props} from './manage'
import './manage.css'
export {filmKey,filmFields}
export default function FilmManager(p:Props){
 const all=getFilms(p.data),[id,set]=useState('f0')
 const shown=all.filter(f=>(f.title+' '+f.cat).toLowerCase().includes(p.query.toLowerCase()))
 const f=shown.find(e=>e.id===id)||shown[0],i=all.indexOf(f)
 useEffect(()=>{
  const target=filmFields.get(p.selected)??(p.selected.startsWith('film:')?p.selected.slice(5):'')
  if(target){set(target);p.clear()}
 },[p.selected,p.clear])
 const save=(a:Film[])=>pack(p,filmKey,a)
 function edit(change:Partial<Film>){save(all.map(x=>x===f?{...f,...change}:x))}
 function category(old=''){
  const cat=prompt('Category name',old)?.trim()
  return cat&&cat.toLowerCase()!=='all'?cat.slice(0,48):''
 }
 async function add(file:File){
  const cat=category(i>0?f.cat:'New edits')
  if(!cat)return
  const video=await p.upload(file,true)
  const poster=video.startsWith('https://res.cloudinary.com/')?video.replace('/video/upload/','/video/upload/so_0,w_1000/').replace(/\.[^./]+$/,'.jpg'):all[0].poster
  const item={id:crypto.randomUUID(),title:file.name.replace(/\.[^.]+$/,'').slice(0,100),video,cat,poster}
  if(save([...all,item]))set(item.id)
 }
 function file(label:string,video:boolean,job:(file:File)=>Promise<void>){
  return <label>{label}<input type="file" accept={video?'video/mp4,video/webm':'image/jpeg,image/png,image/webp,image/avif,image/gif'} onChange={e=>{const file=e.target.files?.[0];e.target.value='';if(file)void p.run(async()=>{await job(file)})}}/></label>
 }
 return <section id="hb-film" className="hbManage">
 <b>Film library</b>
 {file('Add new video',true,add)}
 <small>MP4 or WebM · up to 100 MB. Clear search before adding.</small>
 {!f?<p>No matching clips.</p>:<>
 <select aria-label="Selected film" value={f.id} onChange={e=>set(e.target.value)}>{shown.map(x=><option key={x.id} value={x.id}>{x.title} · {x.cat}</option>)}</select>
 {f.video?<video key={f.video} poster={f.poster} src={f.video} controls playsInline preload="metadata"/>:<img src={f.poster} alt={f.title}/>}
 <b>{f.title}</b>
 <div className="actions"><button onClick={()=>{const t=prompt('Video title',f.title)?.trim();if(t)edit({title:t.slice(0,100)})}}>Rename clip</button>
 {i>0&&<><button disabled={i===1} onClick={()=>save(swap(all,i,i-1))}>Earlier</button><button disabled={i===all.length-1} onClick={()=>save(swap(all,i,i+1))}>Later</button></>}</div>
 {i>0&&<><label>Category<select value={f.cat} onChange={e=>edit({cat:e.target.value})}>{[...new Set(all.slice(1).map(x=>x.cat))].map(c=><option key={c}>{c}</option>)}</select></label>
 <div className="actions"><button onClick={()=>{const cat=category();if(cat)edit({cat})}}>+ New category</button>
 <button onClick={()=>{const cat=category(f.cat);if(cat)save(all.map(x=>x.cat===f.cat?{...x,cat}:x))}}>Rename category</button></div></>}
 {file('Custom thumbnail',false,async file=>edit({poster:await p.upload(file,false)}))}
 {file(f.video?'Replace video':'Upload video to slot',true,async file=>edit({video:await p.upload(file,true)}))}
 {f.video&&<button onClick={()=>edit({video:''})}>Keep thumbnail only</button>}
 {i>0&&<button className="remove" onClick={()=>{if(confirm('Remove this clip from the portfolio?'))save(all.filter(x=>x!==f))}}>Delete clip</button>}
 </>}</section>
}
