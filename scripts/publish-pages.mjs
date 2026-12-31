// Keep credentials in process memory. Never evaluate pasted text or print it.
import {spawnSync} from 'node:child_process'
const input=(process.env.CLOUDFLARE_API_TOKEN || '').trim()
// Cloudflare user tokens have a cfut_ prefix. Accept one token even in a copied example.
const matches=input.match(/(?<![A-Za-z0-9_])cfut_[a-zA-Z0-9_-]{40,80}(?![a-zA-Z0-9_-])/g) || []
const value=matches.length===1 ? matches[0] : ''
if(!value) {
 console.error('::error::GitHub secret does not contain a single Cloudflare API token in a supported format. Verify the secret value.')
 process.exit(1)
}
const result=spawnSync(process.env.RUNNER_TEMP+'/publisher/node_modules/.bin/wrangler',
 ['pages','deploy','dist-pages','--project-name','devhandyman','--branch','master'],
 {env:{...process.env,CLOUDFLARE_API_TOKEN:value},stdio:'pipe',encoding:'utf8'})
if(result.status!==0){
 const codes=[...(result.stdout+' '+result.stderr).matchAll(/\[code: (\d+)\]/g)].map(m=>m[1])
 console.error('::error::Deployment failed. Cloudflare error codes '+(codes.join(', ')||'unavailable'))
 process.exit(1)
}
console.log('Published devhandyman.pages.dev')
