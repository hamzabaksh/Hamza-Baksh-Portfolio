import type {Values} from './content'
export function attachPicker(frame:HTMLIFrameElement,page:string,data:Values,fields:Record<string,{page:string,v:string,kind:string}>,pick:(id:string)=>void,navigate:(hash:string)=>void){
 const doc=frame.contentDocument,win=frame.contentWindow
 if(!doc||!win)return
 win.addEventListener('hashchange',()=>navigate(win.location.hash.slice(1)))
 const style=doc.createElement('style')
 style.textContent='[data-edit-hb]{outline:3px solid #2635ff!important;outline-offset:3px;cursor:crosshair!important}'
 doc.head.append(style)
 function match(el:Element){
  const film=el.closest('[data-hb-film]')?.getAttribute('data-hb-film')
  if(film)return 'film:'+film
  const project=el.closest('[data-hb-project]')?.getAttribute('data-hb-project')
  if(project)return 'project:'+project
  const design=el.closest('[data-hb-design]')?.getAttribute('data-hb-design')
  if(design)return 'design:'+design
  const photo=el.closest('[data-hb-photo]')?.getAttribute('data-hb-photo')
  if(photo)return 'photo:'+photo
  const card=el.closest('.project-card')
  if(card)for(const name of ['development','graphic','photography','video'])if(card.classList.contains(name))return 'poster_'+name
  const group=el.closest('.hbHead')?'Header':page==='Header'?'Home':page
  const src=el.getAttribute('src')
  const text=el.textContent?.trim().replace(/\s+/g,' ')
  if(!src&&!text)return
  const keys=src?win?.hbMedia?.[src]:undefined
  const options=Object.entries(fields).filter(([key,f])=>src?keys?.includes(key)||(data[key]??f.v)===src:f.kind==='Text'&&(data[key]??f.v).trim().replace(/\s+/g,' ')===text)
  return (options.find(([,f])=>f.page===group)??options.find(([,f])=>f.page==='Home'))?.[0]
 }
 let last:Element|null=null
 doc.addEventListener('pointerover',e=>{
  last?.removeAttribute('data-edit-hb')
  const el=e.target as Element
  last=match(el)?el:null
  last?.setAttribute('data-edit-hb','')
 },true)
 doc.addEventListener('click',e=>{
  const key=match(e.target as Element)
  if(key){e.preventDefault();e.stopImmediatePropagation();pick(key)}
 },true)
}
