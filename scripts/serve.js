import {createGzip} from 'node:zlib'
import {createServer} from 'node:http'
import {resolve,extname,sep} from 'node:path'
import {createReadStream, statSync} from 'node:fs'
// Network preview is opt-in and serves only the static build.
const host=process.env.PREVIEW_IP||'127.0.0.1'
const prefix=process.env.PREVIEW_PATH||''
if(host!=='127.0.0.1' && (!/^192\.168\.\d+\.\d+$/.test(host)||!/^\/[a-f0-9]{20,}$/.test(prefix)||process.argv[2]!=='dist'))throw Error('Use a private LAN address, a preview path and dist')
const port=Number(process.env.PORT||4173)
const root=resolve(process.argv[2]||'.')
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2'}
createServer((req,res)=>{
 try{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
 if(!pathname.startsWith(prefix+'/')||pathname.includes('..'))throw Error()
 const name=pathname.slice(prefix.length+1)||'index.html'
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('X-Robots-Tag','noindex, nofollow')
 if(host!=='127.0.0.1' && req.headers.host!==host+':'+port) throw Error()
 if(!/^(index\.html|src\/|preloader-digits\/|media\/)/.test(name)) throw Error()
 const file=resolve(root,name)
 if(!file.startsWith(root+sep)||!statSync(file).isFile()) throw Error()
 const {size,mtimeMs}=statSync(file)
 const tag='"'+size+'-'+mtimeMs+'"'
 res.setHeader('ETag',tag)
 res.setHeader('Cache-Control',prefix && name!=='index.html'?'private, max-age=600':'no-cache')
 res.setHeader('Vary','Accept-Encoding')
 if(req.headers['if-none-match']===tag){res.writeHead(304).end();return}
 if(!req.headers.range && /\bgzip\b/.test(req.headers['accept-encoding']||'') && /\.(html|css|js|svg)$/.test(file)){
   res.writeHead(200,{'Content-Type':types[extname(file)],'Content-Encoding':'gzip'})
   if(req.method==='HEAD')res.end()
   else createReadStream(file).pipe(createGzip()).pipe(res)
   return
 }
 const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
 const start=Number(range?.[1]||0),end=Math.min(Number(range?.[2]||size-1),size-1)
 if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size}).end();return}
 if(range) res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
 res.writeHead(range?206:200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Length':end-start+1,'Accept-Ranges':'bytes'})
 if(req.method==='HEAD')res.end()
 else createReadStream(file,{start,end}).pipe(res)
 }catch{res.writeHead(404).end()}
}).listen(port,host,()=>console.log('http://'+host+':'+port+prefix+'/'))
