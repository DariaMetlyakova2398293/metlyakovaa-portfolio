import {cpSync,rmSync,mkdirSync} from 'node:fs'
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist')
for(const path of ['index.html','src','media','preloader-digits']) cpSync(path,'dist/'+path,{recursive:true})
