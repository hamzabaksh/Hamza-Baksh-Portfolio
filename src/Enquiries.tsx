import {useEffect,useState,useRef,useLayoutEffect} from 'react'
import {Inbox,ArrowLeft,Search,Download,Mail,Trash2,Copy,MessageCircle,ChevronLeft,ChevronRight,LockKeyhole,Save,ArrowUpDown} from 'lucide-react'
export type Entry={id:string,name:string,email:string,phone:string,project:string,note:string,created:{toDate:()=>Date},source:string,status:string,notes:string,unread:boolean}
const stages=['New','Contacted','In progress','Completed','Declined']
type Changes=Partial<Pick<Entry,'status'|'notes'|'unread'>>
async function write(id:string,data?:Changes){
 const f=await import('firebase/firestore')
 const ref=f.doc(f.getFirestore(),'enquiries',id)
 if(data)await f.updateDoc(ref,data)
 else await f.deleteDoc(ref)
}
function csv(rows:Entry[]){
 const escape=(value:string)=>'"'+(/^[\s]*[=+@-]|^[\t\r\n]/.test(value)?"'":'')+value.replaceAll('"','""')+'"'
 const lines=rows.map(x=>[x.name,x.email,x.phone,x.project,x.note,x.source,x.status,x.created.toDate().toISOString(),x.notes].map(escape).join(','))
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\uFEFFName,Email,Phone,Project,Message,Source,Status,Received,Notes\r\n'+lines.join('\r\n')],{type:'text/csv'}))
 link.download='HB-enquiries.csv'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
export function InboxLink({show,toggle}:{show:boolean,toggle:()=>void}){
 const [rows,set]=useState<Entry[]>([]),[state,info]=useState('Loading…')
 const [q,search]=useState(''),[filter,stage]=useState('All enquiries'),[selected,pick]=useState('')
 useEffect(()=>{
  let active=true,stop:undefined|(()=>void)
  const fail=()=>{if(active){set([]);info('Could not load enquiries. Check owner access and Firestore rules.')}}
  import('firebase/firestore').then(f=>{
   if(!active)return
   stop=f.onSnapshot(f.query(f.collection(f.getFirestore(),'enquiries'),f.orderBy('created','desc')),snap=>{
    set(snap.docs.map(doc=>({...doc.data(),id:doc.id} as Entry)));info('')
   },fail)
  }).catch(fail)
  return ()=>{active=false;stop?.()}
 },[])
 const board=useRef<HTMLElement>(null)
 const scroll=useRef(0),lastRow=useRef('')
 const [oldest,sort]=useState(false),[busy,lock]=useState(false),[notice,say]=useState('')
 const [draft,edit]=useState<string|null>(null)
 const [sequence,order]=useState<string[]>([])
 const current=rows.find(x=>x.id===selected)
 const dirty=draft!==null && draft!==current?.notes
 const count=rows.filter(x=>x.unread).length
 const list=rows.filter(x=>(filter==='All enquiries'||(filter==='Unread'?x.unread:x.status===filter))&&
  [x.name,x.email,x.project,x.phone,x.note].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
 if(oldest)list.reverse()
 const ids=new Set(rows.map(x=>x.id))
 const path=sequence.filter(id=>ids.has(id))
 const at=path.indexOf(selected)
 const allowLeave=()=>!busy&&(!dirty||confirm('Discard your unsaved private notes?'))
 useEffect(()=>{
  if(!dirty)return
  const guard=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true}
  window.addEventListener('beforeunload',guard)
  return ()=>window.removeEventListener('beforeunload',guard)
 },[dirty])
 useLayoutEffect(()=>{
  if(!show||!board.current)return
  const el=board.current
  el.scrollTop=selected?0:scroll.current
  const target=selected?el.querySelector<HTMLElement>('h2'):el.querySelector<HTMLElement>('[data-return="true"]')
  target?.focus({preventScroll:true})
 },[show,selected])
 function close(){
  pick('');edit(null);say('')
 }
 function openRow(x:Entry){
  if(!allowLeave())return
  if(!selected){
   scroll.current=board.current?.scrollTop||0
   lastRow.current=x.id
   order(list.map(r=>r.id))
  }
  say('');edit(null);pick(x.id)
  if(x.unread)void write(x.id,{unread:false}).catch(()=>say('Could not mark as read.'))
 }
 async function change(x:Entry,data?:Changes){
  if(busy)return
  lock(true);say('Saving…')
  try{
   await write(x.id,data)
   if(!data){close();say('Enquiry deleted.')}
   else if(data.notes!==undefined){edit(null);say('Private notes saved.')}
   else say('Updated.')
  }catch{say('Could not save. Check your connection and try again.')}
  finally{lock(false)}
 }
 const date=(x:Entry)=>x.created.toDate().toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})
 const badge=(x:Entry)=><span className="eqBadge" data-stage={x.status}>{x.status}</span>
 const avatar=(x:Entry)=><span aria-hidden="true" className="eqAvatar">{x.name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase()}</span>
 return <><button className="inboxLink" aria-expanded={show} onClick={()=>{
  if(show){if(!allowLeave())return;if(!selected)scroll.current=board.current?.scrollTop||0;close()}
  toggle()
 }}>{show?<><ArrowLeft/>Back to Editor</>:<><Inbox/>View Enquiries {!!count&&<b>{count}</b>}</>}</button>
 {show&&<section ref={board} className="enqBoard" aria-label="Client enquiries" onKeyDown={e=>{
  if(e.key==='Escape'&&selected&&allowLeave())close()
 }}>
 {selected?<div className="eqDetail">
  <div className="eqBar">
   <button className="eqBack" disabled={busy} onClick={()=>{if(allowLeave())close()}}><ArrowLeft/>All enquiries</button>
   {at>=0&&<div className="eqNav"><span>{at+1} of {path.length}</span>
   {[-1,1].map(n=>{
    const target=rows.find(x=>x.id===path[at+n])
    return <button key={n} aria-label={n<0?'Previous enquiry':'Next enquiry'} disabled={!target||busy} onClick={()=>target&&openRow(target)}>{n<0?<ChevronLeft/>:<ChevronRight/>}</button>
   })}</div>}
  </div>
  {current?<><div className="eqTitle">{avatar(current)}<div><h2 tabIndex={-1}>{current.name}</h2>
   <p>{current.source} · {date(current)}</p></div>{badge(current)}</div>
  <div className="eqColumns">
   <div className="eqCard">
    <h3>Project request</h3><h4>{current.project}</h4>
    <p className="eqText">{current.note}</p>
    <h3>Contact details</h3>
    <div className="eqContact">{current.email}
    <button aria-label="Copy email" title="Copy email" onClick={async()=>{
     try{await navigator.clipboard.writeText(current.email);say('Email copied.')}catch{say('Select the address to copy it manually.')}
    }}><Copy/></button></div>
    {current.phone&&<p>{current.phone}</p>}
    <div className="eqLinks"><a href={'mailto:'+encodeURIComponent(current.email).replace('%40','@')+'?subject='+encodeURIComponent('Re: '+current.project.replace(/[\r\n]/g,' '))}><Mail/>Reply by email</a>
    {current.phone&&<a href={'https://wa.me/'+current.phone.replace(/\D/g,'')} target="_blank" rel="noreferrer"><MessageCircle/>WhatsApp</a>}</div>
   </div>
   <div className="eqCard">
    <label>Enquiry status<select disabled={busy} value={current.status} onChange={e=>change(current,{status:e.target.value})}>{stages.map(s=><option key={s}>{s}</option>)}</select></label>
    <button disabled={busy} onClick={()=>change(current,{unread:!current.unread})}>{current.unread?'Mark as read':'Mark as unread'}</button>
    <label><span><LockKeyhole/>Private notes</span>
    <textarea disabled={busy} maxLength={2000} placeholder="Add follow-up details…" value={draft??current.notes} onChange={e=>edit(e.target.value)}/></label>
    <div className="eqBar"><button className="primary" disabled={!dirty||busy} onClick={()=>change(current,{notes:draft??current.notes})}><Save/>Save notes</button>
    <span>{dirty?'Unsaved · ':''}{(draft??current.notes).length}/2000</span></div>
   </div>
  </div>
  <div className="eqBar"><span role="status">{notice}</span>
  <button className="eqDanger" disabled={busy} onClick={()=>{if(confirm('Permanently delete the enquiry and notes for '+current.name+' from Firestore?'))void change(current)}}><Trash2/>Delete enquiry</button></div>
  </>:<p>{state||'This enquiry is no longer available.'}</p>}
 </div>:<>
 <div className="eqBar"><h2>Client Enquiries <span className="eqCount">{count} unread</span></h2>
 <button disabled={!list.length} onClick={()=>csv(list)}><Download/>Export CSV ({list.length})</button></div>
 <div className="eqFilters">
 <label><Search/><input type="search" placeholder="Search client, project or message" aria-label="Search enquiries" value={q} onChange={e=>search(e.target.value)}/></label>
 <select aria-label="Filter enquiries" value={filter} onChange={e=>stage(e.target.value)}>{['All enquiries','Unread',...stages].map(s=><option key={s}>{s}</option>)}</select>
 <button onClick={()=>sort(!oldest)}><ArrowUpDown/>{oldest?'Oldest first':'Newest first'}</button></div>
 <div role="status">{notice}</div>
 {state||(!list.length?<div className="eqEmpty"><Inbox/><p>{rows.length?'No matching enquiries':'No enquiries yet'}</p>
 {rows.length>0&&<button onClick={()=>{search('');stage('All enquiries')}}>Clear filters</button>}</div>:<>
 <div className="eqGrid eqLabels"><span>Client</span><span>Project & message</span><span>Source</span><span>Status</span><span>Received</span></div>
 {list.map(x=><button className="eqGrid eqRow" key={x.id} data-return={x.id===lastRow.current} onClick={()=>openRow(x)}>
 <span className="eqClient">{avatar(x)}<span><b>{x.unread&&<i aria-label="Unread">● </i>}{x.name}</b><small>{x.email}</small></span></span>
 <span className="eqProject"><b>{x.project}</b><small>{x.note}</small></span>
 <span className="eqSource">{x.source}</span>{badge(x)}<time>{date(x)}</time><ChevronRight/>
 </button>)}</>)}
 </>}
 </section>}</>
}
