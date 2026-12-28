// Multinomial naive Bayes with equal class priors and add-one smoothing.
const examples = {
  Promotion: [
    'Save on all orders this weekend', 'Shop our sale today for a discount',
    'Use code SPRING for 20 percent off', 'Get free delivery on orders over 30',
    'Half price on prints until Friday', 'Buy two get one free'
  ],
  Event: [
    'Join our pottery workshop on Saturday', 'Register for a live session today',
    'Book your seat for our class', 'Reserve a spot at the studio workshop',
    'Meet the artist at our open day', 'Tickets available for the evening talk'
  ],
  Update: [
    'Our studio is closed for repairs', 'We reopen on Monday with new hours',
    'Our shop has moved to a new address', 'Delivery is delayed by heavy rain',
    'Phone lines are back online', 'Our opening hours have changed'
  ]
}
const words = text => [...new Set((text.toLowerCase().match(/[a-z]+/g)||[])
  .filter(w=>!('a an and are at by for has in is of on our the to we with your'.split(' ').includes(w))))]
const vocab = new Set()
const classes = Object.entries(examples).map(([label,docs])=>{
  const counts = new Map()
  const tokens = docs.flatMap(words)
  for (const term of tokens) {
    vocab.add(term)
    counts.set(term,(counts.get(term)||0)+1)
  }
  return {label,counts,total:tokens.length}
})
export function classify(text) {
  const known = words(text).filter(w=>vocab.has(w))
  const [first,second] = classes.map(({label,counts,total})=>({
    label, evidence:known.filter(w=>counts.has(w)),
    score:known.reduce((s,w)=>s+Math.log(((counts.get(w)||0)+1)/(total+vocab.size)),0)
  })).sort((a,b)=>b.score-a.score)
  const weak = first.evidence.length<2 || first.score-second.score<Math.log(2)
  return weak ? {label:'Manual review',evidence:known} : first
}
export async function fingerprint(body,destination,page) {
  const data = new TextEncoder().encode(JSON.stringify([body,destination,page]))
  const bytes = await crypto.subtle.digest('SHA-256',data)
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
