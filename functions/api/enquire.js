const json=(status,ok=false)=>Response.json({ok},{status,headers:{'Cache-Control':'no-store'}})
const post=(url,data,headers={})=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(data),signal:AbortSignal.timeout(5000)})
async function notify(env,item,id) {
 const send=async(to,subject,text,reply_to)=>{
  const r=await post('https://api.resend.com/emails',{from:env.HB_FROM,to:[to],subject,text,reply_to},{Authorization:'Bearer '+env.HB_MAIL_KEY,'Idempotency-Key':id+'-'+subject})
  if(!r.ok)throw Error('mail')
 }
 if(env.HB_MAIL_KEY && env.HB_FROM && env.HB_INBOX){
  await Promise.all([
   send(env.HB_INBOX,'New portfolio enquiry',Object.values(item).join('\n'),item.email),
   send(item.email,'Your enquiry was received','Thanks for contacting Hamza Baksh. Your project enquiry has been received. No action is needed if you did not request this.',env.HB_INBOX)
  ])
 }else{
  const r=await post('https://formspree.io/f/xaejvwnz',item,{Accept:'application/json'})
  if(!r.ok)throw Error('notification')
 }
}
export async function onRequestPost({request,env,waitUntil}){
 const site=new URL(request.url)
 if(env.VITE_HB_ENQUIRIES!=='on'||!env.HB_WRITER_EMAIL||!env.HB_WRITER_PASSWORD||!env.HB_TURNSTILE_SECRET||!env.VITE_HB_PROJECT||!env.VITE_HB_KEY)return json(503)
 if(request.headers.get('Origin')!==site.origin||request.headers.get('Content-Type')!=='application/json')return json(403)
 if(!request.headers.get('Content-Length')||Number(request.headers.get('Content-Length'))>16000)return json(413)
 const d=await request.json().catch(()=>null)
 const valid=(v,n)=>typeof v==='string'&&v.trim()&&v.length<=n
 if(!d||!valid(d.name,100)||!valid(d.email,254)||!/^[a-zA-Z0-9._%+'-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(d.email)||!valid(d.note,1200)||!valid(d.token,2048)||!/^\w{8}(-\w{4}){3}-\w{12}$/.test(d.id)||!['Development','Graphic Design','Photography','Video Editing','Other'].includes(d.project)||(d.project==='Other'&&!valid(d.project_other,120))||(d.phone&&!/^\+?[0-9]{8,15}$/.test(d.phone)))return json(400)
 try{
  const check=await (await post('https://challenges.cloudflare.com/turnstile/v0/siteverify',{secret:env.HB_TURNSTILE_SECRET,response:d.token,remoteip:request.headers.get('CF-Connecting-IP')||undefined})).json()
  if(!check.success||check.hostname!==site.hostname||check.action!=='enquiry')return json(403)
  const auth=await post('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+encodeURIComponent(env.VITE_HB_KEY),{email:env.HB_WRITER_EMAIL,password:env.HB_WRITER_PASSWORD,returnSecureToken:true})
  if(!auth.ok)return json(503)
  const {idToken}=await auth.json()
  const item={name:d.name.trim(),email:d.email,phone:d.phone||'',project:d.project==='Other'?d.project_other.trim():d.project,note:d.note.trim()}
  const fields=Object.fromEntries(Object.entries({...item,status:'New',source:'Contact form',notes:''}).map(([k,stringValue])=>[k,{stringValue}]))
  fields.unread={booleanValue:true}
  fields.created={timestampValue:new Date().toISOString()}
  const url='https://firestore.googleapis.com/v1/projects/'+env.VITE_HB_PROJECT+'/databases/(default)/documents/enquiries?documentId='+d.id
  const saved=await post(url,{fields},{Authorization:'Bearer '+idToken})
  if(saved.status===409)return json(200,true)
  if(!saved.ok)return json(503)
  waitUntil(notify(env,item,d.id).catch(()=>console.error('Enquiry stored, check email configuration')))
  return json(201,true)
 }catch{return json(503)}
}
