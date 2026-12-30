import designs from './designSeed.json'
import seed from './photoSeed.json'
import type {Values} from './content'
export const galleryKey='hbPhotography1'
export const designKey='hbDesign1'
export const designKeys=new Map<string,string>()
for(const [id,title] of designs){designKeys.set(id,id);designKeys.set(title,id)}
export const photoKeys=new Map<string,string>()
export type Item={id:string;folder:string;title:string;url:string}
export type Gallery={folders:string[];items:Item[]}
const originals=new Map([...seed,...designs].map(row=>[row[0],row]))
for(const [id,title] of seed){photoKeys.set(id,id);photoKeys.set(title,id)}
export function gallery(v:Values,design=false):Gallery{
 const storageKey=design?designKey:galleryKey
 if(v[storageKey]){
  try{
   const g=JSON.parse(v[storageKey])
   if(Array.isArray(g.items)&&Array.isArray(g.folders)&&g.items.every((i:Item)=>i&&typeof i.folder==='string'&&typeof i.url==='string'&&typeof i.title==='string')&&g.folders.every((f:unknown)=>typeof f==='string'))return g
  }catch{ /* Fall back to bundled photos when data is unavailable. */ }
 }
 const folders=new Set<string>()
 const items=(design?designs:seed).map(([id,key,folder,name,src])=>{
  const parts=folder.split('/')
  parts.forEach((_,i)=>folders.add(parts.slice(0,i+1).join('/')))
  return {id,folder,title:v[key]??name,url:v[id]||src}
 })
 return {folders:[...folders],items}
}
export function initialUrl(id:string){return originals.get(id)?.[4]}
export function displayPhoto(item:Item){
 const [cat,...folders]=item.folder.split('/')
 const original=originals.get(item.id)
 const local=original&&original[4]===item.url
 const resize=(width:number)=>item.url.replace(/^https:\/\/res\.cloudinary\.com\/w3eoqfev\/image\/upload\/(?=v\d+\/)/,s=>s+'f_auto,q_auto,c_limit,w_'+width+'/')
 return {...item,cat,folders,thumb:local?(original[5]||item.url):resize(440),preview:local?(original[6]||item.url):resize(1600)}
}
