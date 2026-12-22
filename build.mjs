import { cpSync,readFileSync,writeFileSync,readdirSync } from 'node:fs'
const host=process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const origin=host?'https://'+host:'http://localhost:8000'
cpSync('site','dist',{recursive:true})
for(const name of readdirSync('site/share').filter(n=>n.endsWith('.html'))){
 const path='dist/share/'+name
 writeFileSync(path,readFileSync(path,'utf8').replaceAll('__SITE_ORIGIN__',origin))
}
