import {useEffect,useState} from 'react'
import {Inbox,ArrowLeft,Search,Download,Mail,Trash2} from 'lucide-react'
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
 const count=rows.filter(x=>x.unread).length
 const list=rows.filter(x=>(filter==='All enquiries'||x.status===filter)&&[x.name,x.email,x.project,x.phone,x.note].join(' ').toLowerCase().includes(q.toLowerCase()))
 const current=rows.find(x=>x.id===selected)
 const fail=()=>alert('Could not save. Check connection and permissions.')
 return <><button className="inboxLink" aria-expanded={show} onClick={toggle}>{show?<><ArrowLeft/>Back to Editor</>:<><Inbox/>View Enquiries {!!count&&<b>{count}</b>}</>}</button>
 {show&&<section className="enqBoard">
 <div className="enqLine"><h2>Client Enquiries</h2><b aria-live="polite">{count} unread</b>
 <label><Search/><input placeholder="Search enquiries" aria-label="Search enquiries" value={q} onChange={e=>search(e.target.value)}/></label>
 <select aria-label="Status filter" value={filter} onChange={e=>stage(e.target.value)}>{['All enquiries',...stages].map(s=><option key={s}>{s}</option>)}</select>
 <button disabled={!list.length} onClick={()=>csv(list)}><Download/> CSV</button></div>
 {state||(!list.length?'No enquiries found.':'')}
 {current&&<article key={current.id}>
 <div className="enqLine"><h3>{current.name}</h3><button onClick={()=>pick('')}>Close</button></div>
 <p>{current.project} · {current.created.toDate().toLocaleString()}</p>
 <p style={{whiteSpace:'pre-wrap'}}>{current.note}</p>
 <div className="enqLine"><a href={'mailto:'+current.email}><Mail/>{current.email}</a>
 {current.phone&&<a target="_blank" rel="noreferrer" href={'https://wa.me/'+current.phone.replace(/\D/g,'')}>WhatsApp {current.phone}</a>}
 <select aria-label="Update status" value={current.status} onChange={e=>write(current.id,{status:e.target.value}).catch(fail)}>{stages.map(s=><option key={s}>{s}</option>)}</select></div>
 <textarea id="hbPrivate" aria-label="Private notes" placeholder="Private notes" maxLength={2000} defaultValue={current.notes}/>
 <div className="enqLine"><button className="primary" onClick={()=>write(current.id,{notes:(document.getElementById('hbPrivate') as HTMLTextAreaElement).value}).then(()=>alert('Notes saved'),fail)}>Save notes</button>
 <button onClick={()=>{if(confirm('Permanently delete this Firestore enquiry?'))void write(current.id).catch(fail)}}><Trash2/>Delete</button></div></article>}
 {list.map(x=><button className="enqRow" key={x.id} onClick={e=>{pick(x.id);if(x.unread)void write(x.id,{unread:false}).catch(fail);e.currentTarget.closest('section')?.scrollTo(0,0)}}>
 <b>{x.unread?'● ':''}{x.name}</b><span>{x.project}</span><span>{x.source}</span><em>{x.status}</em><time>{x.created.toDate().toLocaleDateString()}</time></button>)}
 </section>}</>
}
