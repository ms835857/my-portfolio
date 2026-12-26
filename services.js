// Keep the illustrations readable with JS off or reduced motion enabled.
const model = document.querySelector('.model')
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const motion = document.querySelector('#motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const stars = []
const dots = []
const makeStar = () => ({
  x:Math.random()-.5, y:Math.random()-.5, z:Math.random(), phase:Math.random()*6.28
})
let paused = reduced.matches, visible = true, frame, last = 0, elapsed = 0
let x = 0, y = 0, tiltX = 0, tiltY = 0
function resize(){
  // Scale the pairwise line checks to the visible area.
  const count = Math.min(110, Math.max(46, Math.round(innerWidth / 8)))
  while (stars.length < count) stars.push(makeStar())
  stars.length = count
  while (dots.length < count) dots.push([0,0,0])
  dots.length = count
  canvas.width = innerWidth
  canvas.height = innerHeight
  draw()
}
function draw(){
  const w = canvas.width, h = canvas.height
  const t = elapsed/1000
  ctx.clearRect(0,0,w,h)
  stars.forEach((s,i)=>{
    const depth = .85+s.z*.55
    dots[i][0] = w/2+(s.x*w+20*Math.sin(t*.3+s.phase)+tiltX*24)/depth
    dots[i][1] = h/2+(s.y*h+20*Math.cos(t*.24+s.phase)+tiltY*24)/depth
    dots[i][2] = depth
  })
  ctx.fillStyle='#ffcf7899'
  ctx.strokeStyle='#ffcf781e'
  ctx.beginPath()
  const range = Math.min(w*.18,145)
  dots.forEach(([a,b,d],i)=>{
    ctx.fillRect(a,b,2/d,2/d)
    for(let j=0;j<i;j++){
      const c=dots[j][0]
      if(Math.abs(a-c)>=range)continue
      const e=dots[j][1]
      if((a-c)**2+(b-e)**2<range**2){ctx.moveTo(a,b);ctx.lineTo(c,e)}
    }
  })
  ctx.stroke()
}
function tick(now){
  frame=requestAnimationFrame(tick)
  if(now-last<32)return
  elapsed+=Math.min(now-last,50)
  last=now
  tiltX+=(x-tiltX)*.12
  tiltY+=(y-tiltY)*.12
  const t=elapsed/1000
  model.style.transform=`translateY(${Math.sin(t)*7}px) rotateX(${10-tiltY*9}deg) rotateY(${-17+tiltX*12+5*Math.sin(t*.64)}deg) rotateZ(5deg)`
  draw()
}
function sync(){
  cancelAnimationFrame(frame)
  motion.textContent=paused?'▶':'Ⅱ'
  motion.setAttribute('aria-label',paused?'Play animation':'Pause animation')
  if(!paused && visible && !document.hidden)frame=requestAnimationFrame(tick)
}
motion.hidden=false
motion.onclick=()=>{paused=!paused;sync()}
reduced.onchange=()=>{paused=reduced.matches;sync()}
addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse'){x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1}
})
addEventListener('resize',resize)
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(model)
resize()
sync()
