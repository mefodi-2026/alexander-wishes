const data=[
 [
  "portrait-01.webp",
  "Александр Д.",
  "Пусть Бог благословит, чтобы твоё призвание и служение Ему были в радость и чтобы ты всегда осознавал, что находишься на своём месте.\n\nЖелаю, чтобы в мелких и рутинных задачах ты не потерял главную цель, распыляя силы и ресурсы на второстепенное."
 ],
 [
  "portrait-02.webp",
  "Алёна",
  "Пусть в жизни всегда будет место для Божьего присутствия, в сердце — мир, а в служении — радость и добрые плоды."
 ],
 [
  "portrait-03.webp",
  "Вениамин",
  "Счастья, здоровья, успехов!"
 ],
 [
  "portrait-04.webp",
  "Витя",
  "Желаю, чтобы в новом году ты наконец достроил дом! 🏡"
 ],
 [
  "portrait-05.webp",
  "Захар",
  "Желаю, чтобы каждый день был прожит во славу Бога!\n\n«Ибо мы — Его творение, созданы во Христе Иисусе на добрые дела, которые Бог предназначил нам исполнять».\n\nК Ефесянам 2:10"
 ],
 [
  "portrait-06.webp",
  "Катя К.",
  "Желаю тебе Божьих благословений, крепкого здоровья, мудрости и сил! Пусть Господь хранит тебя и твою семью, наполняет ваш дом миром и радостью, а в служении всегда помогает и направляет.\n\nНу и, конечно, побольше терпения с нашей молодёжью! Спасибо тебе за твой труд!) ✨"
 ],
 [
  null,
  "Лиза",
  "Пусть жизнь будет наполнена Божьим благословением, милостью, миром и светом, а душа хранит покой и благодарность."
 ],
 [
  "portrait-08.webp",
  "Надя",
  "Желаю, чтобы каждый твой день был полон чудес Творца!"
 ],
 [
  "portrait-09.webp",
  "Света",
  "«Делая добро, да не унываем, ибо в своё время пожнём, если не ослабеем».\n\nК Галатам 6:9"
 ],
 [
  "portrait-10.webp",
  "Сергей",
  "Желаю тебе, чтобы, где бы ни ступала твоя нога, всегда оставался добрый след. Пусть твоя жизнь приносит радость тебе и окружающим, а самое главное — будет угодна Богу! Пусть Господь обильно благословляет тебя и твою семью! ❤️🙏🫂"
 ],
 [
  "portrait-11.webp",
  "София",
  "Пусть Господь благословляет Вас во всех делах, дарует мудрость в принятии решений, крепкое здоровье и силы для каждого нового дня!"
 ],
 [
  "portrait-12.webp",
  "Таня",
  "Пусть каждый твой труд приносит добрые плоды, а Господь всегда направляет, укрепляет и благословляет на этом пути."
 ],
 [
  "portrait-13.webp",
  "Тимофей Б.",
  "«…твёрдое утешение имели мы, прибегшие взяться за предлежащую надежду, которая для души есть как бы якорь безопасный и крепкий…»\n\nК Евреям 6:18–19"
 ],
 [
  "portrait-14.webp",
  "Ульяна",
  "«…бойся Господа и удаляйся от зла».\n\nПритчи 3:7"
 ],
 [
  "portrait-15.webp",
  "Яков",
  "Желаю, чтобы Иисус Христос был в центре твоей жизни!!!"
 ],
 [
  "portrait-16.webp",
  "Ян",
  "Good health, a sea of positivity and happiness! 🥳\nBut most importantly — God's blessings! ❤️"
 ]
]
const $=s=>document.querySelector(s),fig=$('figure'),n=data.length
let j=0,start
function show(k){
 if(k<0){location.href='index.html';return}
 if(k>=n){
  area.onpointerdown=null
  const finish=()=>{area.hidden=true;area.style.display='none';scrollTo(0,0);celebrate()}
  if(reduce.matches)return finish()
  fig.lastElementChild.animate([{transform:fig.lastElementChild.style.transform||'none'},{transform:'translateX(-145%) rotate(-23deg)'}],{duration:330,fill:'forwards'})
  area.animate([{opacity:1},{opacity:0}],{duration:340,fill:'forwards'}).onfinish=finish
  return
 }
 const dir=k<j?-1:1, old=fig.lastElementChild
 j=k
 $('h1').textContent=data[j][1]
 $('p').textContent=data[j][2]
 fig.replaceChildren(...[2,1,0].filter(d=>j+d<n).map(d=>{
  const [id,name]=data[j+d],im=id?new Image():document.createElement('span')
  if(!id){
   im.className='initial'
   im.textContent=name.split(' ').map(word=>word[0]).join('')
   im.setAttribute('aria-hidden','true')
   return im
  }
  im.src=id;im.alt=d?'':name;im.draggable=false;return im
 }))
 if(old&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  fig.insertBefore(old,fig.lastElementChild);old.style.zIndex='5';old.style.transform=old.style.transform||'none'
  old.animate([{transform:old.style.transform||'none'},{transform:'translateX('+(-dir*130)+'%) rotate('+(-dir*21)+'deg)',opacity:0}],{duration:370,easing:'ease-out'}).onfinish=()=>old.remove()
  $('article div').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380})
 }
 scrollTo(0,0)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function reset(){
 if(!start)return
 const card=start.card
 start=null
 card.style.transition=reduce.matches?'':'transform 210ms ease-out'
 card.style.transform=''
}
function move(t){
 const dx=t.clientX-start.x,dy=t.clientY-start.y
 if(!start.locked){
  if(Math.max(Math.abs(dx),Math.abs(dy))<9)return
  if(Math.abs(dx)<Math.abs(dy)*1.3)return reset()
  start.locked=true
 }
 start.dx=dx
 if(!reduce.matches)start.card.style.transform='translateX('+dx*.85+'px) rotate('+dx*.045+'deg)'
}
const area=$('main')
area.onpointerdown=e=>{
 if(!e.isPrimary){reset();return}
 if(e.button!==0||e.target.closest('a'))return
 reset()
 area.setPointerCapture(e.pointerId)
 const card=fig.lastElementChild
 card.style.transition='none'
 start={id:e.pointerId,x:e.clientX,y:e.clientY,card}
}
area.onpointermove=e=>{if(start?.id===e.pointerId)move(e)}
area.onlostpointercapture=area.onpointercancel=e=>{if(start?.id===e.pointerId)reset()}
area.onpointerup=e=>{
 if(start?.id!==e.pointerId)return
 move(e)
 if(!start?.locked||Math.abs(start.dx)<Math.min(72,innerWidth*.14))return reset()
 const next=j-Math.sign(start.dx)
 if(next<0)reset()
 start=null
 show(next)
}
show(0)
