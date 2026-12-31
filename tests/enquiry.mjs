import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {onRequest} from '../functions/api/enquiry.js'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'))
const env={PULL_KEY:crypto.randomUUID()+crypto.randomUUID(),INBOX:{
  prepare(sql){const stmt=db.prepare(sql);return {all:()=>({results:stmt.all()}),bind(...args){return {all:()=>({results:stmt.all(...args)}),run:()=>stmt.run(...args)}}}},
  batch(stmts){return stmts.map(s=>s.all())}
}}
const origin='https://devhandyman.pages.dev'
const brief={fullname:'Fictional Company',email:'testing@example.invalid',message:'I need a workflow to assign incoming support requests.',service:'Automation',website:'',consent:true}
async function post(data,auth=false,source=origin){
 const body=JSON.stringify(data)
 const headers={'Content-Length':String(Buffer.byteLength(body)),'Content-Type':'application/json',Origin:source}
 if(auth)headers.Authorization='Bearer '+env.PULL_KEY
 return onRequest({request:new Request(origin+'/api/enquiry',{method:'POST',headers,body}),env})
}
assert.equal((await post(brief,false,'https://example.invalid')).status,403)
for(const fields of [{consent:false},{email:'bad'},{message:'short'},{website:'spam'},{service:'made up'}])assert.equal((await post({...brief,...fields})).status,400)
const first=await post(brief)
assert.equal(first.status,202)
assert.deepEqual(await first.json(),await (await post(brief)).json())
assert.equal((await post({op:'pull'})).status,403)
const {items}=await (await post({op:'pull'},true)).json()
assert.equal(items.length,1)
assert.equal(JSON.parse(items[0].payload).email,brief.email)
assert.equal((await post({op:'ack',id:items[0].id},true)).status,200)
assert.equal(db.prepare('SELECT payload FROM enquiries').get().payload,null)
for(let i=0;i<5;i++) assert.equal((await post({...brief,message:brief.message+i})).status,i===4?429:202)
console.log('Origin, consent, validation, deduplication, queue access, acknowledgement and throttling passed')
