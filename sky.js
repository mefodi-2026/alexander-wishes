function celebrate(){
 const panel=document.querySelector('#finale')
 panel.hidden=false
 const canvas=panel.querySelector('canvas'),c=canvas.getContext('2d')
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const colors=['#ffb262','#ffe6a4','#ff9074','#9ae7ff','#d6baff']
 const glow=colors.map(color=>{
  const s=document.createElement('canvas');s.width=s.height=40
  const g=s.getContext('2d'),a=g.createRadialGradient(20,20,0,20,20,20)
  a.addColorStop(0,'white');a.addColorStop(.13,color);a.addColorStop(.42,color+'4a');a.addColorStop(1,color+'00')
  g.fillStyle=a;g.fillRect(0,0,40,40);return s
 })
 const bursts=[[.23,.19,0,0],[.8,.24,.53,3],[.53,.12,1.45,1],[.18,.77,2.4,4],[.84,.74,2.67,0],[.68,.17,3.95,2],[.27,.25,4.2,1],[.5,.86,5.55,3]]
 const stars=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*1.5])
 const bits=Array.from({length:86},(_,i)=>{
  const a=i*2.4,r=.45+.55*Math.random()
  return [r*Math.cos(a),r*Math.sin(a),1.05+Math.random()*1.25]
 })
 let w,h,frame,prev=-100,start=performance.now()
 function light(i,x,y,r){c.drawImage(glow[i],x-r,y-r,r*2,r*2)}
 function draw(time){
  c.clearRect(0,0,w,h);c.globalCompositeOperation='lighter'
  c.fillStyle='#accff5';c.globalAlpha=.48
  for(const [x,y,r] of stars)c.fillRect(w*x,h*y,r,r)
  bursts.forEach(([u,v,delay,col],b)=>{
   const t=still? .58:(time-delay+8.5)%7.7-.8
   if(t>2.3)return
   const x=w*u,y=h*v,R=Math.min(w*.34,h*.2,198)
   if(t<0){
    for(let i=0;i<16;i++){
     const a=-t/.8+i*.009
     c.globalAlpha=(1-i/16)*.85
     light(1,x+R*a*.34,y+(h-y)*(.4*a+.6*a*a),i?3:9)
    }
    return
   }
   if(t<.3){c.globalAlpha=1-t/.3;light(col,x,y,R*.6)}
   for(const [dx,dy,life] of bits){
    if(t>life)continue
    const k=(1-t/life),intensity=k*(.85+.15*Math.cos(t*23+life*40))
    c.beginPath()
    for(let z=0;z<4;z++){
     const a=Math.max(0,t-z*.046),d=R*(1-Math.exp(-2.35*a))
     const X=x+d*dx,Y=y+d*dy+R*.24*a*a
     if(!z){c.globalAlpha=intensity;light(col,X,Y,5*k+2)}
     c.lineTo(X,Y)
    }
    c.strokeStyle=colors[col];c.lineWidth=1.3*k+.2;c.globalAlpha=intensity*.78;c.stroke()
   }
  })
 }
 function tick(now){if(now-prev>=32){prev=now;draw((now-start)/1000)}frame=requestAnimationFrame(tick)}
 function resize(){
  cancelAnimationFrame(frame)
  if(document.hidden)return
  w=innerWidth;h=innerHeight
  const p=Math.min(devicePixelRatio,1.5,Math.sqrt(1800000/(w*h)))
  canvas.width=w*p;canvas.height=h*p;c.setTransform(p,0,0,p,0,0)
  if(still)draw(0);else frame=requestAnimationFrame(tick)
 }
 addEventListener('resize',resize);document.addEventListener('visibilitychange',resize);resize()
}
