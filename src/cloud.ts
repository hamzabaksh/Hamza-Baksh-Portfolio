import {initializeApp} from 'firebase/app'
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut} from 'firebase/auth'
import {getFirestore,doc,getDocFromServer,setDoc,runTransaction} from 'firebase/firestore'

import {project,type Values} from './content'
const app=initializeApp({projectId:project,authDomain:project+'.firebaseapp.com',apiKey:import.meta.env.VITE_HB_KEY,storageBucket:import.meta.env.VITE_HB_BUCKET,appId:import.meta.env.VITE_HB_APP})
const auth=getAuth(app), db=getFirestore(app),live=doc(db,'hb/live'),draft=doc(db,'hb/draft')
let base:string|undefined
export async function login(){
 const {user}=await signInWithPopup(auth,new GoogleAuthProvider())
 if(!user.emailVerified||user.uid!==import.meta.env.VITE_HB_UID){await signOut(auth);throw Error('Account not authorized')}
 const d=await getDocFromServer(draft)
 base=(await getDocFromServer(live)).data()?.content
 return JSON.parse(d.data()?.content??base??'{}')
}
export async function save(v:Values){await setDoc(draft,{content:JSON.stringify(v)})}
export async function publish(v:Values){
 const content=JSON.stringify(v)
 await runTransaction(db,async tx=>{
  const old=(await tx.get(live)).data()?.content
  if(old!==base) throw Error('Live content changed. Reload before publishing.')
  tx.set(doc(db,'hb/previous'),{content:old??'{}'})
  tx.set(live,{content});tx.set(draft,{content})
 })
 base=content
}
export async function previous(){return JSON.parse((await getDocFromServer(doc(db,'hb/previous'))).data()?.content??'{}')}
export async function upload(file:File){
 const token=await auth.currentUser?.getIdToken()
 if(!token)throw Error('Sign in again')
 const sign=await fetch('/api/hb-sign',{method:'POST',headers:{Authorization:'Bearer '+token}})
 if(!sign.headers.get('content-type')?.includes('application/json'))throw Error('Upload function missing. Check server installation.')
 const fields=await sign.json()
 if(!sign.ok)throw Error(fields.error)
 const body=new FormData()
 for(const [k,v] of Object.entries(fields))body.append(k,String(v))
 body.append('file',file)
 const type=file.type.startsWith('video/')?'video':'image'
 const result=await fetch('https://api.cloudinary.com/v1_1/w3eoqfev/'+type+'/upload',{method:'POST',body})
 const info=await result.json()
 if(!result.ok||!info.secure_url)throw Error(info.error?.message||'Cloudinary upload failed')
 return info.secure_url as string
}
export function logout(){return signOut(auth)}
