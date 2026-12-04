const $=s=>document.querySelector(s);
const fleet=[{n:'Sedans',p:30,c:'#e8edf0',w:1},{n:'SUVs',p:50,c:'#15191c',w:1.12},{n:'Sports Cars',p:100,c:'#4fd01c',w:.9},{n:'Vans & Minivans',p:70,c:'#b9bcc0',w:1.2}];
const IMG=['images/c0.jpg', 'images/c1.jpg', 'images/c2.jpg', 'images/c3.jpg'];
const bgs=`<defs><linearGradient id="q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e7f85"/><stop offset=".6" stop-color="#2d4448"/><stop offset="1" stop-color="#101c14"/></linearGradient></defs><rect width="200" height="220" fill="url(#q)"/><path d="M0 110 50 60 90 100 130 50 200 110V220H0Z" fill="#1d3a34"/><rect y="140" width="200" height="80" fill="#101a14"/>`;
$('#cards').innerHTML=fleet.map((f,i)=>{const h=f.n=='Vans & Minivans'?58:f.n=='SUVs'?50:42,y=150-h;return`<button class="card rv" data-n="${f.n}" style="transition-delay:${i*80}ms"><img class="bgs" src="${IMG[i]}" alt="${f.n}"><div class="in"><div><b>${f.n}</b><span>from $${f.p}/day</span></div><i class="go"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M2 8h12m-5-5 5 5-5 5"/></svg></i></div></button>`}).join('');
/* nav */
const hd=$('#hd'),sc=$('#sc');
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>40);if(innerWidth>760&&y<900){sc.style.setProperty('--sy',y*.12+'px')}},{passive:true});
$('#bg').onclick=()=>$('#lk').classList.toggle('open');
const secs=[...document.querySelectorAll('.links a')];
secs.forEach(a=>a.onclick=()=>{secs.forEach(x=>x.classList.remove('on'));a.classList.add('on');$('#lk').classList.remove('open')});
$('#sb').onclick=()=>{location.hash='book';setTimeout(()=>$('#loc').focus(),500)};
/* dates */
const today=new Date().toISOString().slice(0,10);$('#pd').min=$('#dd').min=today;
$('#pd').onchange=()=>{$('#dd').min=$('#pd').value;if($('#dd').value&&$('#dd').value<$('#pd').value)$('#dd').value=''};
/* search & cards */
const res=$('#res');
function show(t){res.innerHTML=t+'<button type="button" id="clr">Clear</button>';res.className='on';$('#clr').onclick=reset}
function reset(){res.className='';document.querySelectorAll('.card').forEach(c=>c.classList.remove('dim','sel'))}
function filter(n){document.querySelectorAll('.card').forEach(c=>{const m=!n||c.dataset.n==n;c.classList.toggle('dim',!m);c.classList.toggle('sel',!!n&&m)})}
$('#bf').onsubmit=e=>{e.preventDefault();const l=$('#loc').value,p=$('#pd').value,d=$('#dd').value,t=$('#ct').value;
 if(!l||!p||!d){show('Please choose a pick-up location, pick-up date and drop-off date.');return}
 if(d<p){show('Drop-off date must be after the pick-up date.');return}
 const days=Math.max(1,Math.round((new Date(d)-new Date(p))/864e5)),m=fleet.filter(f=>!t||f.n==t);
 show(`${m.length} vehicle type${m.length>1?'s':''} available at <b>${l}</b>, ${p} → ${d} (${days} day${days>1?'s':''}). ${m.map(f=>`${f.n}: $${f.p*days}`).join(' · ')}`);
 filter(t);$('#fleet').scrollIntoView({behavior:'smooth'})};
document.querySelectorAll('.card').forEach(c=>c.onclick=()=>{$('#ct').value=c.dataset.n;filter(c.dataset.n);const f=fleet.find(x=>x.n==c.dataset.n);show(`${f.n} selected – from $${f.p}/day. Choose location and dates, then press Search Cars.`);$('#book').scrollIntoView({behavior:'smooth',block:'center'})});
$('#all').onclick=()=>{$('#ct').value='';reset();show('Showing all vehicle types – from $30/day.')};
document.querySelectorAll('.bi').forEach(b=>b.onclick=()=>{$('#book').scrollIntoView({behavior:'smooth',block:'center'});show(b.dataset.t+' – included with every booking. Choose your dates to begin.')});
/* modal */
$('#wv').onclick=()=>$('#mod').classList.add('on');$('#mc').onclick=()=>$('#mod').classList.remove('on');
$('#mod').onclick=e=>{if(e.target.id=='mod')$('#mod').classList.remove('on')};addEventListener('keydown',e=>{if(e.key=='Escape')$('#mod').classList.remove('on')});
/* reveal + loader */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
addEventListener('load',()=>setTimeout(()=>$('#ld').classList.add('off'),350));

const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,hov=matchMedia('(hover:hover)').matches;
addEventListener('scroll',()=>{$('#pg').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`},{passive:true});
if(!rm){
 const hr=$('#home');
 if(hov)hr.addEventListener('mousemove',e=>{const r=hr.getBoundingClientRect();sc.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*-22+'px');sc.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*-12+'px')});
 const cv=document.createElement('canvas');cv.id='fx';hr.appendChild(cv);const x=cv.getContext('2d'),dpr=Math.min(devicePixelRatio,2);let w,H,ps=[],on=true;
 const rs=()=>{w=hr.clientWidth;H=hr.clientHeight;cv.width=w*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};rs();addEventListener('resize',rs);
 for(let i=0;i<(innerWidth<760?16:40);i++)ps.push({x:Math.random()*w,y:Math.random()*H,r:Math.random()*2+.6,vy:-(Math.random()*.3+.06),vx:(Math.random()-.5)*.2,p:Math.random()*6.28,s:Math.random()*.02+.008});
 const tk=()=>{if(on){x.clearRect(0,0,w,H);x.shadowColor='#7ddc1f';x.shadowBlur=12;for(const q of ps){q.x+=q.vx+Math.sin(q.p)*.15;q.y+=q.vy;q.p+=q.s;if(q.y<-10){q.y=H+10;q.x=Math.random()*w}x.beginPath();x.fillStyle=`rgba(150,255,70,${.3+.35*Math.sin(q.p*3)})`;x.arc(q.x,q.y,q.r,0,6.283);x.fill()}}requestAnimationFrame(tk)};
 new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hr);tk();
 if(hov)document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;c.style.transition='box-shadow .35s,border-color .35s';c.style.transform=`perspective(700px) rotateY(${(px-.5)*14}deg) rotateX(${(.5-py)*14}deg) translateY(-8px)`;c.style.setProperty('--gx',px*100+'%');c.style.setProperty('--gy',py*100+'%')});c.addEventListener('mouseleave',()=>{c.style.transition='';c.style.transform=''})});
}