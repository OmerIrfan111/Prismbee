// headline word swap
const sw=document.querySelector('.swap');
if(sw){const words=['brand','store','product','cafe','clinic'];let i=0;
setInterval(()=>{sw.classList.add('out');setTimeout(()=>{i=(i+1)%words.length;sw.textContent=words[i];sw.classList.remove('out')},460)},2600)}

// tabs (playable demos)
document.querySelectorAll('[data-tabs]').forEach(box=>{
 const tabs=box.querySelectorAll('.tab'),panels=box.querySelectorAll('[data-panel]');
 tabs.forEach(t=>t.onclick=()=>{tabs.forEach(x=>x.classList.remove('on'));t.classList.add('on');
  panels.forEach(p=>{const on=p.dataset.panel===t.dataset.tab;p.hidden=!on;
   p.querySelectorAll('video').forEach(v=>on?v.play().catch(()=>{}):v.pause())})});
});

// website mock theme + headline changer
const mock=document.querySelector('#mock');
if(mock){document.querySelector('#mockTheme').onclick=()=>mock.classList.toggle('light');
 const heads=['Your brand, but premium.','Look premium. Grow faster.','Built to be remembered.'];let h=0;
 document.querySelector('#mockHead').onclick=()=>{h=(h+1)%heads.length;mock.querySelector('h3').textContent=heads[h]}}

// creatives carousel
const car=document.querySelector('#carousel');
if(car){const imgs=[...car.querySelectorAll('img')];let c=0;
 const show=()=>imgs.forEach((im,i)=>im.hidden=i!==c);show();
 document.querySelector('#carNext').onclick=()=>{c=(c+1)%imgs.length;show()};
 document.querySelector('#carPrev').onclick=()=>{c=(c-1+imgs.length)%imgs.length;show()}}

// work filter
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 document.querySelectorAll('[data-kind]').forEach(card=>{
  const on=b.dataset.filter==='all'||card.dataset.kind===b.dataset.filter;card.hidden=!on;
  card.querySelectorAll('video').forEach(v=>on?v.play().catch(()=>{}):v.pause())})});

// geo pricing: Pakistan PKR only, UK GBP, EU EUR, else USD. No switcher.
const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
const cur=tz==='Asia/Karachi'?'PKR':tz==='Europe/London'?'GBP':tz.startsWith('Europe/')?'EUR':'USD';
const prices={PKR:['Rs 15,000','Rs 30,000','Rs 50,000','Rs 9,000','Rs 18,000','Rs 30,000'],
USD:['$490','$990','$1,990','$294','$594','$1,194'],
GBP:['£390','£790','£1,590','£234','£474','£954'],
EUR:['€450','€910','€1,830','€270','€546','€1,098']}[cur];
const order=[0,3,1,4,2,5];
document.querySelectorAll('[data-price]').forEach((el,i)=>{if(prices[order[i]])el.textContent=prices[order[i]]});

// package recommender (solutions/packages)
const reels=document.querySelector('#reels'),cre=document.querySelector('#creatives');
if(reels){const out=document.querySelector('#recommend');
 const upd=()=>{document.querySelector('#reelsVal').textContent=reels.value;
  document.querySelector('#creVal').textContent=cre.value;
  const n=Math.max(+reels.value,+cre.value);
  out.textContent=n<=8?'Starter fits you.':n<=16?'Growth fits you.':'Authority fits you.'};
 reels.oninput=cre.oninput=upd;upd()}

// contact form -> mailto (no backend yet)
const form=document.querySelector('#contactForm');
if(form)form.onsubmit=e=>{e.preventDefault();
 const d=new FormData(form);
 location.href='mailto:contact@prismbee.site?subject='+encodeURIComponent('Prismbee enquiry from '+d.get('name'))
 +'&body='+encodeURIComponent(d.get('need')+'\n\n'+d.get('message')+'\n\n'+d.get('email'))};
