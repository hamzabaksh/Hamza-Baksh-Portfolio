import seed from './filmSeed.json'
import {readItems} from './manage'
import type {Values} from './content'
export const filmKey='hbFilms1'
export type Film={id:string;cat:string;title:string;poster:string;video:string}
export const filmFields=new Map(seed.flatMap(f=>Object.values(f.keys).map(k=>[k,f.id] as const)))
export function getFilms(v:Values){
 const defaults=seed.map(({keys,...f})=>({...f,title:v[keys.title]??f.title,video:v[keys.video]??f.video,poster:v[keys.poster]||f.poster}))
 const list=readItems<Film>(v,filmKey,defaults)
 return list.length?list:defaults
}
