// @ts-ignore JS Pages Function shared with local Vite middleware
import { onRequest } from "./functions/api/hb-sign.js"
import {loadEnv} from "vite"
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: process.env.HB_PUBLIC || "public",
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), {name:"hb-local-sign",configureServer(server){
    const env=loadEnv("development",process.cwd(),"CLOUDINARY_")
    server.middlewares.use("/api/hb-sign",async(req,res)=>{
      const request=new Request("http://localhost/api/hb-sign",{method:req.method,headers:{authorization:req.headers.authorization||""}})
      const result=await onRequest({request,env})
      res.writeHead(result.status,{"Content-Type":"application/json","Cache-Control":"no-store"})
      res.end(await result.text())
    })
  }}],
})