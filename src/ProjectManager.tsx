import {useState,useEffect} from 'react'
import {getProjects,projectFields,projectKey,safeLink,type Project} from './projects'
import {pack,swap,type Props} from './manage'
export {projectFields,projectKey}
export default function ProjectManager(p:Props){
 const rows=getProjects(p.data),[id,set]=useState('p0')
 const shown=rows.filter(x=>(x.name+' '+x.category).toLowerCase().includes(p.query.toLowerCase()))
 const item=shown.find(x=>x.id===id)||shown[0],i=rows.indexOf(item)
 useEffect(()=>{
  const target=projectFields.get(p.selected)??(p.selected.startsWith('project:')?p.selected.slice(8):'')
  if(target){set(target);p.clear()}
 },[p.selected,p.clear])
 const save=(items:Project[])=>pack(p,projectKey,items)
 function edit(delta:Partial<Project>){save(rows.map(x=>x.id===item.id?{...x,...delta}:x))}
 function add(){
  const name=prompt('Project name')?.trim().slice(0,100)
  if(!name)return
  const project={name,id:crypto.randomUUID(),original:-1,category:'Websites',desc:'',url:'',logo:'',cover:'',caption:'',featured:false,pages:[]}
  if(save([...rows,project]))set(project.id)
 }
 function image(label:string,field:'logo'|'cover'|'desktop'|'mobile'){
  const many=field==='desktop'||field==='mobile'
  return <label>{label}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" multiple={many} onChange={e=>{
   const files=Array.from(e.target.files||[]);e.target.value=''
   if(!files.length)return
   if(files.length>20||files.some(f=>f.size>10485760))return alert('Up to 20 images, maximum 10 MB each.')
   void p.run(async()=>{
    if(field==='cover'||field==='logo'){edit({[field]:await p.upload(files[0],false)});return}
    const pages=item.pages.slice()
    try{for(const f of files)pages.push({src:await p.upload(f,false),label:f.name.replace(/\.[^.]+$/,'').slice(0,90),mobile:field==='mobile'})}
    finally{if(pages.length>item.pages.length)edit({pages})}
   })
  }}/></label>
 }
 return <section className="hbManage" id="hb-project"><b>Project library</b>
 <button className="primary" disabled={!!p.query} onClick={add}>+ Add project</button>
 {p.query&&<small>Clear search to add projects.</small>}
 {!item?<p>No matching projects</p>:<>
 <select value={item.id} aria-label="Project" onChange={e=>set(e.target.value)}>{shown.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select>
 <div className="actions"><button disabled={i===0} onClick={()=>save(swap(rows,i,i-1))}>Earlier</button><button disabled={i===rows.length-1} onClick={()=>save(swap(rows,i,i+1))}>Later</button></div>
 <label>Name<input maxLength={100} value={item.name} onChange={e=>edit({name:e.target.value})}/></label>
 <label>Category<select value={item.category} onChange={e=>edit({category:e.target.value})}>{['Websites','Apps','AI','Games'].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Card caption<input maxLength={120} value={item.caption} onChange={e=>edit({caption:e.target.value})}/></label>
 <label>Description<textarea rows={4} maxLength={3000} value={item.desc} onChange={e=>edit({desc:e.target.value})}/></label>
 <label>Website or game URL<input type="url" placeholder="https://" value={item.url} onChange={e=>edit({url:e.target.value.trim()})}/></label>
 {item.url&&!safeLink(item.url)&&<small>Enter a valid HTTPS link. Invalid links are hidden.</small>}
 <button aria-pressed={item.featured} onClick={()=>edit({featured:!item.featured})}>{item.featured?'★ Featured · unpin':'☆ Feature on Development'}</button>
 {item.logo&&<img src={item.logo} alt="Project logo"/>}
 {image('Logo','logo')}
 {item.cover&&<><img src={item.cover} alt="Project cover"/><button onClick={()=>edit({cover:''})}>Reset cover</button></>}
 {image('Project cover','cover')}
 {image('Desktop screenshots','desktop')}
 {image('Mobile screenshots','mobile')}
 {item.pages.map((s,j)=><div className="screen" key={s.src+j}>
 <small>{s.mobile?'Mobile':'Desktop'} · {j+1}</small><img loading="lazy" src={s.src} alt={s.label}/>
 <input aria-label="Screenshot label" value={s.label} onChange={e=>edit({pages:item.pages.map((x,k)=>k===j?{...x,label:e.target.value}:x)})}/>
 <div className="actions"><button disabled={!j} onClick={()=>edit({pages:swap(item.pages,j,j-1)})}>↑</button><button disabled={j===item.pages.length-1} onClick={()=>edit({pages:swap(item.pages,j,j+1)})}>↓</button>
 <button onClick={()=>{if(confirm('Remove this screenshot?'))edit({pages:item.pages.filter((_,k)=>k!==j)})}}>Remove</button></div>
 </div>)}
 <button disabled={rows.length===1} className="remove" onClick={()=>{if(confirm('Remove '+item.name+' from Development?'))save(rows.filter(x=>x!==item))}}>Delete project</button>
 </>}</section>
}
