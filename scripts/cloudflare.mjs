// Run after npm run build. Leave the OAuth homepage and privacy policy at their registered URLs.
import {readdirSync,readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {dirname} from 'node:path'
const base='https://ms835857.github.io/my-portfolio/'
const origin='https://devhandyman.pages.dev/'
const target='dist-pages'
if(existsSync(target)) throw Error('Move the previous dist-pages directory before rebuilding')
const slugs=readdirSync('dist').filter(file=>file.endsWith('.html') && file!=='index.html')
for(const file of readdirSync('dist',{recursive:true,withFileTypes:true})){
 if(file.isDirectory()) continue
 const path=file.parentPath.slice(4)+'/'+file.name
 if(path.startsWith('/devhandyman-crm/')) continue
 if(!file.isFile() || !/\.(html|css|js|txt|xml|png|jpg|pdf|svg|woff2|ico|webp|jpeg)$/i.test(path)) throw Error(path)
 const dest=target+path
 mkdirSync(dirname(dest),{recursive:true})
 let content=readFileSync('dist'+path)
 if(/\.(html|css|js|txt|xml)$/.test(path)){
  content=content.toString().replace(/^.*devhandyman-crm\/.*\n/gm, line=>path.startsWith('/sitemap.')?'':line)
    .replaceAll(base,origin).replaceAll('/my-portfolio/','/').replaceAll('./devhandyman-crm/',base+'devhandyman-crm/')
  for(const slug of slugs) for(const prefix of ['./',origin]){
    content=content.replaceAll(prefix+slug,prefix+slug.slice(0,-5))
  }
 }
 writeFileSync(dest,content)
}
writeFileSync(target+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml\n')
writeFileSync(target+'/404.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page unavailable | Dev_Handyman</title><main><h1>Page unavailable</h1><a href="/">Visit Muhammad Saad’s portfolio</a> · <a href="/research">Research library</a></main></html>')
