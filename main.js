window.POSTS=[
{slug:'phishing-in-2026',title:'Why phishing still works, and what actually stops it',cat:'Awareness',date:'2026-10-14',read:'4 min',excerpt:'Training alone fails. Layered controls and fast reporting do the real work.',body:['Most breaches we investigate still begin with a convincing email. The messages are better written now, and attackers use real context scraped from public profiles.','Annual training slides do little. What helps is a one-click report button, mailbox rules that flag lookalike domains, and phishing-resistant sign-in such as passkeys so a stolen password is not enough.','Measure the report rate, not the click rate. Teams that celebrate fast reports find incidents in minutes instead of weeks.']},
{slug:'patch-prioritization',title:'A practical way to prioritize patches',cat:'Engineering',date:'2026-09-02',read:'5 min',excerpt:'Stop sorting by severity score. Sort by exposure and exploitability.',body:['A scanner that returns 4,000 findings is not a plan. Start with what is reachable from the internet, then what is known to be exploited, then what touches sensitive data.','Use the public known-exploited vulnerabilities catalog as a tripwire. Anything listed there on an exposed system gets fixed within days, not sprints.','Everything else goes into a monthly cycle with a clear owner. Track mean time to remediate per team and review it openly.']},
{slug:'incident-response-basics',title:'The first hour of an incident',cat:'Response',date:'2026-07-21',read:'6 min',excerpt:'What to do, who to call, and what to leave untouched.',body:['Contain first, investigate second. Isolate affected hosts from the network but keep them powered on so memory evidence survives.','Open a single incident channel and name one person as commander. Everyone else reports to them. Write down times as events happen.','Do not wipe or reimage until forensics has copies. Call legal and your insurer early, because notification clocks may already be running.']}];

/* ClickWise — shared behaviour (vanilla JS) */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),3200)};
const okMail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
/* header, back-to-top, reading progress */
const hd=$('.hd'),bt=$('.top');
const sc=()=>{hd.classList.toggle('sm',scrollY>40);bt.classList.toggle('on',scrollY>600);};
addEventListener('scroll',sc,{passive:true});sc();
bt.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
/* theme */
$('.theme').onclick=()=>{const d=document.documentElement,n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('iw-theme',n)}catch(e){}};
/* drawer with focus trap */
const dr=$('.drawer'),mb=$('.menu');dr.inert=true;
const openDr=o=>{dr.inert=!o;dr.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';(o?$('button',dr):mb).focus()};
mb.onclick=()=>openDr(true);$('button',dr).onclick=()=>openDr(false);
dr.addEventListener('keydown',e=>{if(e.key==='Escape')return openDr(false);if(e.key!=='Tab')return;
const f=$$('a,button',dr),a=f[0],z=f[f.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
$$('a',dr).forEach(a=>a.onclick=()=>openDr(false));
/* scroll reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
const reveal=()=>$$('.rv:not(.in)').forEach((el,i)=>{el.style.setProperty('--i',i%4);io.observe(el)});reveal();
/* newsletter + contact validation */
$('.nl').onsubmit=e=>{e.preventDefault();const i=$('input',e.target);if(!okMail(i.value)){i.setAttribute('aria-invalid','true');return toast('Enter a valid email address.')}i.value='';i.removeAttribute('aria-invalid');toast('Subscribed. Check your inbox to confirm.')};
const cf=$('#cf');if(cf)cf.onsubmit=e=>{e.preventDefault();let ok=true;
const chk=(id,bad,msg)=>{const el=$('#'+id),er=$('#'+id+'-e');const b=bad(el.value.trim());er.textContent=b?msg:'';el.setAttribute('aria-invalid',b);if(b){if(ok)el.focus();ok=false}};
chk('n',v=>v.length<2,'Enter your name.');chk('m',v=>!okMail(v),'Enter a valid email address.');chk('t',v=>v.length<20,'Write at least 20 characters.');
if(ok){cf.reset();toast('Message sent. We reply within one business day.')}};
/* FAQ accordion */
$$('.faq button').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);b.nextElementSibling.hidden=o});
/* portfolio lightbox (native dialog: Esc + focus handled by browser) */
const lb=$('#lb');if(lb){$$('[data-lb]').forEach(t=>t.onclick=()=>{$('#lb-t').textContent=t.dataset.lb;$('#lb-d').textContent=t.dataset.d;lb.showModal()});
$('#lb-x').onclick=()=>lb.close();lb.onclick=e=>{if(e.target===lb)lb.close()}}
/* blog listing: search + filter */
const pl=$('#posts');if(pl){const q=$('#q'),c=$('#cat');
[...new Set(POSTS.map(p=>p.cat))].forEach(k=>c.add(new Option(k,k)));
const draw=()=>{const s=q.value.toLowerCase(),k=c.value;
const r=POSTS.filter(p=>(!k||p.cat===k)&&(p.title+p.excerpt).toLowerCase().includes(s));
pl.innerHTML=r.length?r.map(p=>`<article class="post rv"><span class="chip">${p.cat}</span> <span class="mute">${p.date} · ${p.read}</span><a href="#blog" data-slug="${p.slug}"><h3>${p.title}</h3></a><p class="mute">${p.excerpt}</p></article>`).join(''):'<p>No posts match. Clear the search or pick another topic.</p>';$$('[data-slug]',pl).forEach(a=>a.onclick=e=>{e.preventDefault();showPost(a.dataset.slug)});reveal()};
q.oninput=c.onchange=draw;draw()}
/* post reader (dialog) with reading progress */
const pd=$('#pd'),pb=$('#pd-b');
const showPost=s=>{const p=POSTS.find(x=>x.slug===s);
pb.innerHTML=`<span class="chip">${p.cat}</span> <span class="mute">${p.date} · ${p.read}</span><h2>${p.title}</h2><div class="prose">${p.body.map(t=>`<p>${t}</p>`).join('')}</div>`;
pb.scrollTop=0;$('#pp').style.width='0';pd.showModal()};
pb.onscroll=()=>{const h=pb.scrollHeight-pb.clientHeight;$('#pp').style.width=(h>0?pb.scrollTop/h*100:0)+'%'};
$('#pd-x').onclick=()=>pd.close();
/* scrollspy: highlight current section in nav */
const sp=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.nav a').forEach(a=>a.getAttribute('href')==='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main > [id]').forEach(s=>sp.observe(s));
/* hero threat log */
const lg=$('#log');if(lg){const ev=[['203.0.113.7','SSH brute force','blocked'],['198.51.100.22','SQL injection probe','blocked'],['192.0.2.81','Impossible-travel login','challenged'],['203.0.113.140','Malware beacon','isolated'],['198.51.100.9','Port scan','blocked'],['192.0.2.55','Leaked API key use','revoked']];
let n=0;const add=()=>{const e=ev[n++%ev.length],d=new Date().toTimeString().slice(0,8),li=document.createElement('li');
li.innerHTML=`<time>${d}</time> ${e[0]} ${e[1]} <span class="${e[2]==='challenged'?'no':'ok'}">${e[2]}</span>`;lg.append(li);if(lg.children.length>7)lg.firstChild.remove()};
for(let i=0;i<6;i++)add();if(!rm)setInterval(add,1600)}
})();
