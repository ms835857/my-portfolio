// Keep credentials in process memory. Never evaluate pasted text or print it.
import {spawnSync} from 'node:child_process'
const input=(process.env.CLOUDFLARE_API_TOKEN || '').trim()
const tokenPattern=/^[A-Za-z0-9._~-]{32,256}$/
const value=input.match(/(?:^|[\s"'])Bearer\s+([A-Za-z0-9._~-]+)(?=[\s"']|$)/i)?.[1] ??
 input.replace(/^CLOUDFLARE_API_TOKEN\s*=\s*/i,'').replace(/^["']|["']$/g,'').trim()
if(!tokenPattern.test(value)) {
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
