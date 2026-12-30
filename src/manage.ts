import type {Values} from './content'
export type Props={data:Values;selected:string;clear:()=>void;query:string;run:(job:()=>Promise<void>)=>Promise<void>;upload:(f:File,video:boolean)=>Promise<string>;update:(s:string)=>void}
export function swap<T>(a:T[],i:number,j:number){
 const next=a.slice()
 if(i>=0&&j>=0&&j<next.length)next.splice(j,0,...next.splice(i,1))
 return next
}
export function readItems<T>(data:Values,key:string,defaults:T[]):T[]{
 try{const a=JSON.parse(data[key]);if(Array.isArray(a))return a}catch{/* First use */}
 return defaults
}
export function pack(p:Props,key:string,items:unknown[]){
 const text=JSON.stringify(items)
 if(import.meta.env.VITE_HB_PROJECT&&new Blob([JSON.stringify({...p.data,[key]:text})]).size>960000){alert('Draft is too large to save. Remove some media first.');return false}
 p.update(text);return true
}
