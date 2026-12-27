import {createServer} from 'node:http'
import {resolve,extname,sep} from 'node:path'
import {createReadStream, statSync} from 'node:fs'
const port=Number(process.env.PORT||4173)
const root=resolve(process.argv[2]||'.')
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2'}
createServer((req,res)=>{
 try{
 const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html'
 if(!/^(index\.html|src\/|preloader-digits\/|media\/)/.test(name)) throw Error()
 const file=resolve(root,name)
 if(!file.startsWith(root+sep)||!statSync(file).isFile()) throw Error()
 const size=statSync(file).size
 const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
 const start=Number(range?.[1]||0),end=Math.min(Number(range?.[2]||size-1),size-1)
 if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size}).end();return}
 if(range) res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
 res.writeHead(range?206:200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Length':end-start+1,'Accept-Ranges':'bytes'})
 if(req.method==='HEAD')res.end()
 else createReadStream(file,{start,end}).pipe(res)
 }catch{res.writeHead(404).end()}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port))
