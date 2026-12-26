(() => {
  const el = id => document.getElementById(id)
  const contacts = new Set(), received = new Map(), queue = new Map(), tasks = new Map()
  let last, counter = 0
  function route(item) {
    if (tasks.has(item.id)) return item.id+' already delivered. No duplicate task.'
    if (el('offline').checked) {
      queue.set(item.id,item)
      return item.id+' saved in the queue. Uncheck CRM offline, then retry.'
    }
    queue.delete(item.id)
    contacts.add(item.customer)
    tasks.set(item.id,item)
    return item.id+' assigned to '+item.team+'.'
  }
  function render(message) {
    const metrics = [[contacts.size,'Contacts'],[received.size,'Enquiries'],[tasks.size,'Tasks'],[queue.size,'Queued']]
    el('totals').replaceChildren(...metrics.map(([count,title])=>{
      const box=document.createElement('span'),strong=document.createElement('strong')
      strong.textContent=count
      box.append(strong,title)
      return box
    }))
    el('tasks').replaceChildren(...Array.from(tasks.values()).reverse().map(item=>{
      const row=document.createElement('li')
      row.textContent=item.id+' · '+item.team+' team — reply to '+item.customer+' about '+item.project
      return row
    }))
    if (!tasks.size) el('tasks').textContent='No follow-up tasks yet.'
    el('receipt').textContent=message
    el('replay').disabled=!last
    el('retry').disabled=!queue.size || el('offline').checked
  }
  el('new-lead').onclick=()=>{
    const customer=el('customer').value, team=el('service').value
    if (customer==='Missing email') {
      render('Needs correction. Choose Alex or Sam to supply a valid sample contact.')
      return
    }
    const project={Web:'a website quote',Mobile:'an app prototype',Automation:'a CRM integration'}[team]
    last={id:'REQ-'+(++counter),customer,team,project}
    received.set(last.id,last)
    render(route(last))
  }
  el('replay').onclick=()=>render(route(last))
  el('offline').onchange=()=>render(el('offline').checked?'CRM offline. New enquiries will wait in the queue.':queue.size?'Connection restored. Retry the waiting enquiries.':'CRM online.')
  el('retry').onclick=()=>{
    const count=queue.size
    for(const item of [...queue.values()]) route(item)
    render('Delivered '+count+' queued '+(count===1?'enquiry.':'enquiries.'))
  }
  el('clear-leads').onclick=()=>{
    for(const store of [contacts,received,queue,tasks])store.clear()
    last=null
    counter=0
    el('customer').selectedIndex=el('service').selectedIndex=0
    el('offline').checked=false
    render('Ready for the first enquiry.')
  }
  render('Ready for the first enquiry.')
  el('sim').hidden=false
})()
