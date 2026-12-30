import seed from './projectSeed.json'
import {readItems} from './manage'
import type {Values} from './content'
export const projectKey='hbProjects1'
export const projectFields=new Map<string,string>()
export type Project={id:string;original:number;name:string;category:string;desc:string;url:string;logo:string;cover:string;featured:boolean;caption:string;pages:{src:string;label:string;mobile:boolean}[]}
export function safeLink(s:string){
 try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}
}
export function getProjects(v:Values){
 const rows=seed.map(x=>{
  function val(pair:string|string[]){
   if(typeof pair==='string')return pair
   projectFields.set(pair[0],x.id)
   return v[pair[0]]??pair[1]
  }
  return {...x,name:val(x.name),desc:val(x.desc),url:val(x.url),logo:val(x.logo),caption:'',cover:'',featured:false,pages:x.pages.map(s=>({...s,src:val(s.src)}))}
 })
 const saved=readItems<Project>(v,projectKey,rows)
 return saved.length?saved:rows
}
