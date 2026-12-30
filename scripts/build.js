import {readFileSync,writeFileSync,cpSync,rmSync,mkdirSync} from 'node:fs'
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
for(const path of ['index.html','src','media','preloader-digits','robots.txt','sitemap.xml']) cpSync(path,'dist/'+path,{recursive:true})

// Ship the critical styles in the document so slow connections can paint
// the loading screen before opening additional connections for modules.
const html=readFileSync('index.html','utf8').replace(/<link rel="stylesheet" href="\.\/src\/([\w-]+\.css)">/g,(_,name)=>{
 const css=readFileSync('src/'+name,'utf8').replace(/url\((['"]?)(?!['"]|data:|https?:|\/|#)/g,'url($1./src/')
 return '<style>'+css+'</style>'
})
// The four startup modules form a closed dependency graph. Leave the
// sections, cases and gallery as separate dynamic imports.
const startup=['orbs','loader','mobile','main'].map(name=>
 readFileSync('src/'+name+'.js','utf8')
  .replace(/^import \{[^}]+\} from '\.\/(?:orbs|loader|mobile)\.js'$/gm,'')
  .replace(/^export /gm,'')
  .replaceAll("import('./","import('./src/")
).join('\n;\n')
const page=html.replace(/<link rel="modulepreload"[^>]+>/g,'')
 .replace('<script type="module" src="./src/main.js"></script>',()=>'<script type="module">'+startup+'</script>')
writeFileSync('dist/index.html',page)

// Keep the original Figma masters. Compact excessive fractional precision
// only in path geometry in the delivery copies (under .0005 design px).
for (const name of ['206-170','206-172','208-396','208-401','174-6086','208-313']){
 const file='dist/src/fig/'+name+'.svg'
 const svg=readFileSync(file,'utf8').replace(/ d="[^"]+"/g,d=>
   d.replace(/-?\d+\.\d{4,}/g,n=>Number(n).toFixed(3)))
 writeFileSync(file,svg)
}
