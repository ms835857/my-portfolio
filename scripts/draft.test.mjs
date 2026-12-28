import test from 'node:test'
import assert from 'node:assert/strict'
import {classify,fingerprint} from '../public/draft-model.js'
for(const [input,label] of [
  ['Save 15 percent on prints until Sunday','Promotion'],
  ['Our studio hours have changed','Update'],
  ['Join our evening workshop at 6 PM','Event'],
  ['Purple skies','Manual review'],
  ['Workshop tickets are half price','Manual review'],
  ['This is not a sale. No discount today.','Promotion'] // known false positive
])test(input,()=>assert.equal(classify(input).label,label))
test('changing the amount, destination or Page breaks the match',async()=>{
  const offer='Save 15 percent on prints until Sunday'
  const edited=offer.replace('15','50')
  assert.equal(classify(offer).label,classify(edited).label)
  const id=await fingerprint(offer,'page','Oak')
  for(const args of [[edited,'page','Oak'],[offer,'group','Oak'],[offer,'page','Cedar']])
    assert.notEqual(id,await fingerprint(...args))
  assert.equal(id,await fingerprint(offer,'page','Oak'))
})
