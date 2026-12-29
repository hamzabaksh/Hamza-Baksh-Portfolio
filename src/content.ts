export type Values=Record<string,string>
export const values:Values={}
export function hb(key:string,fallback:string){const value=values[key]??fallback;if(window.hbMedia&&fallback.startsWith("/images/")){const ids=window.hbMedia[value]??=[];if(!ids.includes(key))ids.push(key)}return fallback.startsWith('https:')&&!value.startsWith('https://')?fallback:value}
export const project=import.meta.env.VITE_HB_PROJECT
declare global {interface Window {hbPreview?:Values;hbMedia?:Record<string,string[]>}}
