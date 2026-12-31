const site = 'https://devhandyman.pages.dev'
const reply = (status, body = {}) => Response.json(body, {status, headers:{'Cache-Control':'private, no-store'}})
const encode = value => new TextEncoder().encode(value)
async function digest(value) {
  const bytes = await crypto.subtle.digest('SHA-256',encode(value))
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('')
}

async function handle(request, env) {
  if (new URL(request.url).origin !== site) return reply(404)
  if (request.method !== 'POST') return reply(405)
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply(415)
  const size = Number(request.headers.get('content-length'))
  if (size > 16000) return reply(413)
  if (!env.INBOX || !env.PULL_KEY || env.PULL_KEY.length < 40) return reply(503)
  if (!request.body) return reply(400)
  const reader=request.body.getReader()
  const decoder=new TextDecoder()
  let bytes=0, raw=""
  while (true) {
    const {done,value}=await reader.read()
    if (done) break
    bytes+=value.byteLength
    if (bytes>16000) { await reader.cancel(); return reply(413) }
    raw+=decoder.decode(value,{stream:true})
  }
  let data
  try { data=JSON.parse(raw+decoder.decode()) } catch { return reply(400) }
  if (!data || typeof data !== 'object') return reply(400)
  const db = env.INBOX
  const now = Math.floor(Date.now()/1000)
  if (data.op) {
    if (request.headers.get('Authorization') !== 'Bearer '+env.PULL_KEY) return reply(403)
    if (data.op === 'ack' && /^[a-f0-9-]{36}$/.test(data.id)) {
      await db.prepare('UPDATE enquiries SET payload=NULL, delivered=? WHERE id=? AND delivered IS NULL').bind(now,data.id).run()
      return reply(200,{ok:true})
    }
    if (data.op !== 'pull') return reply(400)
    await db.prepare('DELETE FROM enquiries WHERE delivered IS NOT NULL AND delivered<?').bind(now-86400).run()
    const {results} = await db.prepare('SELECT id,created,payload FROM enquiries WHERE delivered IS NULL ORDER BY created LIMIT 20').all()
    return reply(200,{items:results})
  }
  if (request.headers.get('Origin') !== site) return reply(403)
  const {fullname,email,service,message} = data
  if (data.consent !== true || data.website !== '' || !['Website','Mobile app','Automation','Other'].includes(service)
    || ![fullname,email,message].every(s=>typeof s==='string' && s.trim()===s)
    || !/^[^\r\n]{2,80}$/u.test(fullname) || email.length>254
    || !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)
    || message.length<15 || message.length>2500 || /[\p{Cc}]/u.test((fullname+message).replaceAll('\n',''))) return reply(400)
  const payload=JSON.stringify({fullname,email:email.toLowerCase(),service,message})
  const sender=await digest(env.PULL_KEY+'|ip|'+request.headers.get('CF-Connecting-IP'))
  const fingerprint=await digest(env.PULL_KEY+'|brief|'+payload)
  const id=crypto.randomUUID()
  const [,found]=await db.batch([
    db.prepare(`INSERT INTO enquiries(id,created,sender,fingerprint,payload)
      SELECT ?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM enquiries WHERE fingerprint=? AND created>?)
      AND (SELECT COUNT(*) FROM enquiries WHERE sender=? AND created>?)<5
      AND (SELECT COUNT(*) FROM enquiries WHERE created>?)<150`)
      .bind(id,now,sender,fingerprint,payload,fingerprint,now-86400,sender,now-3600,now-86400),
    db.prepare('SELECT id FROM enquiries WHERE fingerprint=? AND created>? LIMIT 1').bind(fingerprint,now-86400)
  ])
  return found.results.length ? reply(202,{reference:found.results[0].id.slice(0,8)}) : reply(429)
}
export async function onRequest({request,env}) {
  try { return await handle(request,env) } catch { return reply(503) }
}
