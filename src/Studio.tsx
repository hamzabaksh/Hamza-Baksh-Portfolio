import {InboxLink} from './Enquiries'
import * as HB from 'lucide-react'
import MediaLibrary from "./MediaLibrary"
import ProjectManager,{projectKey,projectFields} from './ProjectManager'
import FilmManager,{filmKey,filmFields} from './FilmManager'
import PhotoManager from './PhotoManager'
import {photoKeys, galleryKey, designKeys, designKey} from './gallery'
import {attachPicker} from './picker'
import {useState,useEffect,useRef} from 'react'
import {project,type Values} from './content'
import fields from './fields.json'
import './studio.css'
import "./enquiries.css"
const list=Object.entries(fields)
const pages=[...new Set(list.map(([,f])=>f.page)),'Media Library']
const routes:Record<string,string>={'Graphic Design':'graphic-design','Beyond Work':'beyond-work',Header:'home','Media Library':'home'}
const local=!project&&import.meta.env.DEV&&['localhost','127.0.0.1'].includes(location.hostname)
let cloud:typeof import('./cloud')
function store(data?:Values):Promise<Values>{
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('hb-portfolio-drafts',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('data')
  req.onerror=()=>reject(req.error)
  req.onsuccess=()=>{
   const tx=req.result.transaction('data','readwrite'),table=tx.objectStore('data')
   if(data)table.put(data,'draft')
   const r=table.get('draft')
   tx.oncomplete=()=>{req.result.close();resolve(r.result||{})}
   tx.onabort=()=>reject(tx.error)
  }
 })
}
export default function Studio(){
 const [open,enter]=useState(false),[v,set]=useState<Values>({}),[page,go]=useState('Home'),[q,search]=useState(''),[kind,filter]=useState('All')
 const [msg,tell]=useState(''),[busy,lock]=useState(false),[version,refresh]=useState(0),[wide,expand]=useState(false)
 const [phone,size]=useState(false),[selected,select]=useState('')
 const [past,back]=useState<Values[]>([]),[future,forward]=useState<Values[]>([])
 const last=useRef({key:'',time:0}),frame=useRef<HTMLIFrameElement>(null),scroll=useRef(0)
 const [group,inspect]=useState('Home')
 function switchPage(name:string){
  go(name);inspect(name);select('');search('');filter('All');scroll.current=0;preview(v)
 }
 function pick(id:string){
  if(id.startsWith('film:')||filmFields.has(id)){
   inspect('Films');select(id);search('');filter('All')
   requestAnimationFrame(()=>document.getElementById('hb-film')?.scrollIntoView({block:'center'}))
   return
  }
  if(id.startsWith('project:')||projectFields.has(id)){
   inspect('Development');select(id);search('');filter('All')
   requestAnimationFrame(()=>document.getElementById('hb-project')?.scrollIntoView({block:'center'}))
   return
  }
  if(photoKeys.has(id))id='photo:'+photoKeys.get(id)
  if(designKeys.has(id))id='design:'+designKeys.get(id)
  if(id.startsWith('photo:')||id.startsWith('design:')){
   inspect(id.startsWith('design:')?'Graphic Design':'Photography');select(id);search('');filter('All')
   requestAnimationFrame(()=>document.getElementById('hb-photos')?.scrollIntoView({block:'center'}))
   return
  }
  inspect(fields[id as keyof typeof fields].page);select(id);search('');filter('All')
  requestAnimationFrame(()=>{
   const node=document.getElementById('field-'+id)
   node?.scrollIntoView({block:'center'})
   const input=node?.querySelector('textarea')
   input?.focus({preventScroll:true});input?.select()
  })
 }
 function step(redo:boolean){
  const stack=redo?future:past
  if(!stack.length)return
  const next=stack[stack.length-1]
  if(redo){forward(stack.slice(0,-1));back([...past,v])}
  else{back(stack.slice(0,-1));forward([...future,v])}
  last.current.key='';set(next);tell('Unsaved changes')
 }
 useEffect(()=>{
  if(!open||window.hbPreview===v)return
  const id=setTimeout(()=>{
   scroll.current=frame.current?.contentWindow?.scrollY||0
   preview(v)
  },450)
  return ()=>clearTimeout(id)
 },[v,open])
 async function run(fn:()=>Promise<void>){
  lock(true);tell('Working…')
  try{await fn();tell(old=>old==="Working…"?"Ready":old)}catch(e){tell(String(e))}finally{lock(false)}
 }
 function preview(data:Values){window.hbPreview=data;refresh(i=>i+1)}
 function change(k:string,value?:string){
  const next={...v}
  if(value===undefined)delete next[k];else next[k]=value
  if(k===filmKey||k===galleryKey||k===designKey||last.current.key!==k||Date.now()-last.current.time>900||value===undefined||['Image','Video'].includes(fields[k as keyof typeof fields]?.kind??""))back([...past.slice(-29),v])
  last.current={key:k,time:Date.now()};forward([]);set(next);tell('Unsaved changes')
 }
 async function uploadFile(f:File,video:boolean){
  if(!(video?/^video\/(mp4|webm)$/:/^image\/(jpeg|png|webp|avif|gif)$/).test(f.type)||f.size>100*1024*1024)throw Error('Use JPG, PNG, WebP, AVIF, GIF or MP4/WebM up to 100 MB.')
  const url=local?await new Promise<string>((ok,bad)=>{const reader=new FileReader();reader.onload=()=>ok(String(reader.result));reader.onerror=()=>bad(reader.error);reader.readAsDataURL(f)}):await cloud.upload(f)
  return url
 }
 async function file(k:string,f:File,video:boolean){
  change(k,await uploadFile(f,video))
 }
 const [inbox,showInbox]=useState(false)
 const enabled=!local&&import.meta.env.VITE_HB_ENQUIRIES==='on'
 if(!open)return <main className="studio gate"><section><strong>✳ HB Studio <sup>V2</sup></strong><h1>Portfolio editor</h1><p>{local?'Local workspace • Drafts stay in this browser.':project?'Owner access only':'Google sign-in is not configured.'}</p><button disabled={busy||(!local&&!project)} onClick={()=>run(async()=>{
  if(!local)cloud=await import('./cloud')
  const data=local?await store():await cloud.login()
  set(data);preview(data);enter(true);tell(local?'Local only':'Signed in')
 })}>{local?'Open local editor':'Continue with Google'}</button><p>{msg}</p><a href="/">← Portfolio</a></section></main>
 const route=routes[page]||page.toLowerCase()
 return <main className="studio">
 <fieldset disabled={busy}><header className={enabled?'hbTop withInbox':'hbTop'}>
 <div className="hbIdentity"><strong>✳ HB Studio <sup>V2</sup></strong>
 <small role="status" data-tone={busy?'busy':/saved|published|signed in/i.test(msg)?'ok':/error|failed|denied/i.test(msg)?'error':'pending'}>{msg}</small></div>
 {enabled&&<InboxLink show={inbox} toggle={()=>showInbox(!inbox)}/>}
 <div className="hbViews">
 <button aria-label="Undo" title="Undo" disabled={!past.length} onClick={()=>step(false)}><HB.Undo2/><span>Undo</span></button>
 <button aria-label="Redo" title="Redo" disabled={!future.length} onClick={()=>step(true)}><HB.Redo2/><span>Redo</span></button>
 <div className="hbDevice" role="group" aria-label="Preview size">
 <button aria-label="Desktop" title="Desktop" aria-pressed={!phone} onClick={()=>size(false)}><HB.Monitor/></button>
 <button aria-label="Mobile" title="Mobile" aria-pressed={phone} onClick={()=>size(true)}><HB.Smartphone/></button>
 </div>
 <button className="hbEye" aria-pressed={wide} onClick={()=>{preview(v);expand(!wide)}}>{wide?<><HB.Pencil/>Edit</>:<><HB.Eye/>Preview</>}</button>
 </div>
 <div className="hbActions">
  {!local&&<button className="hbRestore" onClick={()=>run(async()=>{if(confirm('Load previous publication into editor?')){const prev=await cloud.previous();set(prev);preview(prev)}tell('Review before publishing')})}><HB.History/>Restore</button>}
 <button onClick={()=>run(async()=>{if(local)await store(v);else await cloud.save(v);preview(v);tell('Draft saved')})} className="save"><HB.Save/>Save draft</button>
 {!local&&<button className="primary" onClick={()=>{if(confirm('Publish all changes to your public portfolio?'))void run(async()=>{await cloud.publish(v);preview(v);tell('Published')})}}><HB.Rocket/>Publish</button>}
 </div>
 <button className="hbExit" onClick={()=>{if(confirm('Leave editor? Unsaved changes will be lost.'))void run(async()=>{if(!local)await cloud.logout();location.assign('/')})}}><HB.LogOut/>Exit</button></header>
 <div className={wide?'desk full':'desk'}>
 {!wide&&<aside><div className="tools"><select aria-label="Page" value={group} onChange={e=>{switchPage(e.target.value)}}>{pages.map(p=><option key={p}>{p}</option>)}</select>
 <select aria-label="Filter" value={kind} onChange={e=>filter(e.target.value)}>{['All','Text','Image','Video','Link'].map(p=><option key={p}>{p}</option>)}</select>
 <input placeholder="Search this page" value={q} onChange={e=>search(e.target.value)}/>
 <small>Click highlighted text or media in the preview to edit. Changes preview automatically.</small></div>
 {(group==='Photography'||group==='Graphic Design')&&kind!=='Text'&&kind!=='Link'&&<PhotoManager key={group} design={group==='Graphic Design'} data={v} selected={selected} clear={()=>select('')} query={q} run={run} tell={tell} local={local} upload={file=>uploadFile(file,false)} update={text=>change(group==='Graphic Design'?designKey:galleryKey,text)}/>}
 {group==='Media Library'&&<MediaLibrary key={kind+q} data={v} query={q} kind={kind} change={change} tell={tell}/>}
 {group==='Films'&&<FilmManager data={v} selected={selected} clear={()=>select('')} run={run} upload={uploadFile} update={text=>change(filmKey,text)} query={q}/>}
 {group==='Development'&&<ProjectManager data={v} selected={selected} clear={()=>select('')} run={run} upload={uploadFile} update={text=>change(projectKey,text)} query={q}/>}
 {list.filter(([id,f])=>!projectFields.has(id)&&!filmFields.has(id)&&!photoKeys.has(id)&&!designKeys.has(id)&&f.page===group&&(kind==='All'||kind===f.kind)&&(f.label+' '+f.v).toLowerCase().includes(q.toLowerCase())).map(([k,f])=>{
 const value=v[k]??f.v,video=f.kind==='Video'
 return <section key={k} id={"field-"+k} className={selected===k?"picked":""}><small>{f.kind} · {f.label.slice(0,50)}</small>
 {['Image','Video'].includes(f.kind)?<>
 {value&&(video?<video controls preload="none" src={value}/>:<img loading="lazy" src={value} alt={f.label}/>)}
 <input type="file" accept={video?'video/mp4,video/webm':'image/jpeg,image/png,image/webp,image/avif,image/gif'} onChange={e=>{const item=e.target.files?.[0];e.target.value='';if(item)void run(()=>file(k,item,video))}}/></>:<textarea aria-label={f.label} rows={Math.min(7,2+Math.floor(value.length/40))} value={value} onChange={e=>change(k,e.target.value)}/>}
 {v[k]!==undefined&&<button onClick={()=>change(k)}>Reset to original</button>}</section>
 })}</aside>}
 <div className={'stage'+(phone?' phone':'')}><div className="bar"><span>● {wide?'Preview':'Edit mode'}</span>{page} / {phone?'Mobile':'Desktop'}</div>
 <iframe ref={frame} title="Portfolio preview" key={version+'-'+route+'-'+wide} src={'/?hb-preview='+version+'#'+route} onLoad={e=>{
  const el=e.currentTarget
  if(!wide)attachPicker(el,page,v,fields,pick,hash=>{
   const target=pages.find(p=>p!=='Header'&&(routes[p]||p.toLowerCase())===hash)
   if(target)switchPage(target)
  })
  const y=scroll.current
  if(y)setTimeout(()=>el.contentWindow?.scrollTo({top:y,behavior:'instant'}),300)
 }}/></div></div></fieldset></main>
}
