const $=i=>document.getElementById(i),all=s=>document.querySelectorAll(s);
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const tabs={home:'سەرەتا',learn:'وانە',mm:'پارە',quiz:'کویز',log:'دەفتەر',book:'کتێب',about:'دەربارە'};
document.querySelector('nav').innerHTML=Object.entries(tabs).map(([i,n])=>`<a href="#${i}">${n}</a>`).join('');
function route(){const h=location.hash.slice(1),id=tabs[h]?h:'home';all('section').forEach(s=>s.classList.toggle('on',s.id===id));all('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));scrollTo(0,0)}
addEventListener('hashchange',route);route();
const theme=t=>{document.documentElement.dataset.b=t;set('snrzT',t)};theme(get('snrzT')||'');
all('[data-t]').forEach(b=>b.onclick=()=>theme(b.dataset.t));
const img=p=>`<img loading="lazy" src="p/${p}.webp" alt="لاپەڕە ${p}">`;
L.forEach(([t,x,p])=>{const d=document.createElement('details');d.innerHTML=`<summary>${t}</summary><div>${x}</div>`;d.ontoggle=()=>{if(d.open&&!d.dataset.l){d.dataset.l=1;d.insertAdjacentHTML('beforeend',p.map(img).join(''))}};$('les').append(d)});
for(let i=1;i<=57;i++)$('pages').insertAdjacentHTML('beforeend',img(i));
function calc(){const c=+$('cap').value,r=+$('rsk').value,sl=+$('sl').value,x=+$('acc').value;set('snrzC',$('cap').value);
 if(!(c>0&&sl>0)){$('plan').innerHTML='';$('msg').textContent='سەرمایەکەت و دووریی ستۆپ بنووسە بۆ بینینی پلانەکەت';return}
 const t=c*.1,m=t*r/100,l=Math.floor(m/(sl*100)*x*100+1e-9)/100,ok=l>=.01,f=v=>'$'+v.toFixed(2);
 $('msg').textContent=ok?'':'ڕیسکەکەت بۆ بچووکترین لۆت (0.01) بەس نییە. لەجیاتی ڕیسکی گەورەتر، ئەکاونتی سەنت تاقی بکەرەوە.';
 $('plan').innerHTML=[['ئەکاونتی ترەید',f(t)],['لە والێت',f(c-t)],['زۆرترین زیان لە ترەیدێک',f(m)],['قەبارەی لۆت',ok?l.toFixed(2):'—'],['قازانج لە 1:1',ok?f(l*sl*100/x):'—'],['سنووری زیانی ڕۆژانە (٣ ترەید)',f(m*3)]].map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}
$('cap').value=get('snrzC')||'';['cap','rsk','sl','acc'].forEach(i=>$(i).oninput=calc);calc();
let k=0,sc=0;
function quiz(){const q=$('q');$('bar').value=k;
 if(k===Q.length){q.innerHTML=`<h1>${sc} / ${Q.length}</h1><button class="go">دووبارە</button>`;q.lastChild.onclick=()=>{k=sc=0;quiz()};return}
 const[t,o,c]=Q[k];q.innerHTML=`<h3>${t}</h3>`;
 o.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x;b.onclick=()=>{q.querySelectorAll('button').forEach(e=>e.disabled=true);if(i===c){sc++;b.textContent+=' ✓'}else{b.textContent+=' ✗';q.children[c+1].textContent+=' ✓'}setTimeout(()=>{k++;quiz()},1200)};q.append(b)})}
quiz();
let J=[];try{J=JSON.parse(get('snrz')||'[]')}catch(e){}
function draw(){const w=J.filter(x=>x.r==='قازانج').length,z=J.filter(x=>x.r==='زیان').length;
 $('st').textContent=J.length?`ترەید: ${J.length} | ڕێژەی بردنەوە: ${w+z?Math.round(w/(w+z)*100):0}٪`:'هێشتا هیچ ترەیدێک تۆمار نەکراوە';
 $('rows').innerHTML='';J.forEach((x,i)=>{const d=document.createElement('div'),b=document.createElement('button');d.textContent=`${x.d} — ${x.r} — ${x.n}`;b.textContent='سڕینەوە';b.onclick=()=>{J.splice(i,1);save()};d.append(b);$('rows').append(d)})}
function save(){set('snrz',JSON.stringify(J));draw()}
$('add').onclick=()=>{J.unshift({d:new Date().toLocaleDateString('en-GB'),n:$('n').value,r:$('r').value});$('n').value='';save()};draw();
const stars=document.querySelector('.stars');
stars.innerHTML=[1,2,3,4,5].map(i=>`<label><input type="radio" name="stars" value="${i}" required aria-label="${i} ئەستێرە">★</label>`).join('');
const light=n=>[...stars.children].forEach((l,i)=>l.classList.toggle('lit',i<n));stars.onchange=e=>light(+e.target.value);
$('rf').onsubmit=async e=>{e.preventDefault();const f=e.target,m=$('rm');m.textContent='دەنێردرێت...';
 try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0;f.reset();light(0);m.textContent='سوپاس بۆ هەڵسەنگاندنەکەت!'}catch(x){m.textContent='نەنێردرا. دواتر دووبارە هەوڵبدەرەوە.'}};
