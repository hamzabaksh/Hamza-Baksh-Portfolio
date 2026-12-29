export async function onRequest({ request, env }) {
 const reply=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}})
 if(request.method!=='POST')return reply(405,{error:'POST required'})
 const token=request.headers.get('authorization')?.match(/^Bearer ([^ ]+)$/)?.[1]
 if(!token)return reply(401,{error:'Sign in again'})
 const {CLOUDINARY_API_KEY:key,CLOUDINARY_API_SECRET:secret}=env
 if(!key||!secret)return reply(503,{error:'Cloudinary server credentials missing'})
 try{
 const res=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=AIzaSyAdJ0xj4aF7e0GS8_7b5stKebtb2UgYCBA',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:token})})
 if(!res.ok)return reply(401,{error:'Could not verify Firebase sign-in'})
 const user=(await res.json()).users?.[0]
 if(!user?.emailVerified||user.disabled||user.localId!=='I0aencKDKPNQRJ6c0bZwv5iIvIz1')return reply(403,{error:'Owner only'})
 const claims=JSON.parse(atob(token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))
 if(claims.aud!=='hb-studio-portfolio'||claims.firebase?.sign_in_provider!=='google.com'||claims.exp<=Date.now()/1000)return reply(403,{error:'Sign in with Google again'})
 const params={asset_folder:'HB-Studio',overwrite:'false',public_id:'hb_'+crypto.randomUUID(),timestamp:String(Math.floor(Date.now()/1000))}
 const source=Object.entries(params).map(([k,v])=>k+'='+v).join('&')+secret
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(source))
 const signature=Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('')
 return reply(200,{...params,signature,api_key:key})
 }catch{return reply(502,{error:'Firebase verification unavailable. Retry.'})}
}
