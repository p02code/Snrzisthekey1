const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};

// navigation + theme
function route(){const id=$('section'+(location.hash||'#home'))?location.hash.slice(1)||'home':'home';
 $$('section').forEach(s=>s.classList.toggle('on',s.id===id));
 $$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));scrollTo(0,0)}
addEventListener('hashchange',route);route();
document.documentElement.dataset.theme=load('theme','dark');
$('#theme').onclick=()=>{const d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';save('theme',d.theme)};

// PO2 stepper
const P=[[10,20],[50,135],[75,95],[100,130],[130,60],[150,120],[180,170],[205,125],[240,188],[275,128],[345,195]];
const STEPS=[[3,null,"١. بازاڕ ڤالد سەپۆرت (VS) دروست دەکات."],[5,5,"٢. دەگەڕێتەوە و ڕیسپێکتی زۆنەکە دەکات."],[6,null,"٣. زۆنەکە دەشکێنێت: ئینڤێرژن."],[7,7,"٤. یەکەم گەڕانەوە بۆ زۆنە شکاوەکە."],[8,null,"٥. BOS: لۆی پێشوو دەشکێنێت."],[10,9,"٦. PO2: دووەم گەڕانەوە. دوای کۆنفێرمەیشن سێڵ."]];
let step=0;
function draw(){const [n,dot,t]=STEPS[step];
 $('#po2').innerHTML=`<rect class="zone" x="0" y="115" width="360" height="25"/><text x="300" y="110">VS</text><polyline class="price" points="${P.slice(0,n+1).join(' ')}"/>`+(dot?`<circle class="dot" cx="${P[dot][0]}" cy="${P[dot][1]}" r="10"/>`:'');
 $('#stepText').textContent=t}
$('#next').onclick=()=>{step=(step+1)%STEPS.length;draw()};
$('#reset').onclick=()=>{step=0;draw()};draw();

// lessons
$('#power').innerHTML=POWER.map(x=>`<li>${x}</li>`).join('');
const lessons=q=>$('#list').innerHTML=LESSONS.filter(l=>l.join(' ').toLowerCase().includes(q.toLowerCase())).map(([t,b])=>`<details><summary>${t}</summary><p>${b}</p></details>`).join('')||'<p>هیچ نەدۆزرایەوە، وشەیەکی تر تاقیبکەرەوە.</p>';
$('#search').oninput=e=>lessons(e.target.value);lessons('');
$('#tf').innerHTML=TF.slice(0,7).map((t,i)=>`<option value="${i}">زۆن لە ${t}</option>`).join('');
$('#tf').onchange=()=>{const i=+$('#tf').value;$('#tfOut').textContent=`${TF[i+1]} تێپەڕێنە و لە ${TF[i+2]} زۆنەکە بچووک بکەرەوە.`};
$('#tf').value=3;$('#tf').onchange();

// checklist
$('#checks').innerHTML=CHECKS.map(c=>`<label class="check"><input type="checkbox">${c}</label>`).join('');
const verdict=()=>{const n=$$('#checks :checked').length;$('#verdict').textContent=n===CHECKS.length?'هەموو مەرجەکان تەواون.':`داخڵ مەبە: ${CHECKS.length-n} مەرج ماوە.`};
$('#checks').onchange=verdict;$('#clear').onclick=()=>{$$('#checks input').forEach(i=>i.checked=false);verdict()};verdict();

// quiz
let qi=0,score=0;
function quiz(){const box=$('#q');
 if(qi===QUIZ.length){box.innerHTML=`<p class="box">ئەنجام: ${score} لە ${QUIZ.length}</p><button class="gold">دووبارە تاقیبکەرەوە</button>`;box.querySelector('button').onclick=()=>{qi=score=0;quiz()};return}
 const [t,opts,a,why]=QUIZ[qi];
 box.innerHTML=`<small>${qi+1} / ${QUIZ.length}</small><h3>${t}</h3>${opts.map(o=>`<button>${o}</button>`).join('')}`;
 const b=box.querySelectorAll('button');
 b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.disabled=true);b[a].classList.add('right');if(i===a)score++;else x.classList.add('wrong');
  box.insertAdjacentHTML('beforeend',`<p class="box">${why}</p><button class="gold">پرسیاری دواتر</button>`);box.lastElementChild.onclick=()=>{qi++;quiz()}})}
quiz();

// lot calculator
function calc(){const bal=+$('#bal').value,pct=+$('#pct').value,sl=+$('#sl').value,size=+$('#acc').value;
 if(!(bal>0&&pct>0&&sl>0)){$('#lot').textContent='سەرمایە، ڕیسک و ستۆپ بنووسە.';return}
 const risk=bal*pct/100,lot=Math.floor(risk/(sl*size)*100+1e-9)/100;
 $('#lot').textContent=(lot<0.01?'ڕیسکەکە بۆ کەمترین لۆت (0.01) بەس نییە. ترەیدەکە مەکە یان ئەکاونتی سەنت تاقیبکەرەوە.':`لۆت: ${lot.toFixed(2)} — زیانی گەورەترین: $${(lot*sl*size).toFixed(2)}`)+(pct>2?' ئاگاداربە: ئەم ڕیسکە بەرزە.':'')}
$('#risk').oninput=calc;calc();

// journal
let trades=load('trades',[]);
function journal(){const total=trades.reduce((s,t)=>s+t.r,0),wins=trades.filter(t=>t.r>0).length;
 $('#stats').textContent=trades.length?`${trades.length} ترەید، بردنەوە ${Math.round(wins/trades.length*100)}٪، کۆ ${total.toFixed(1)}R`:'یەکەم ترەیدت تۆمار بکە.';
 const ul=$('#trades');ul.innerHTML='';
 trades.forEach((t,i)=>{const li=document.createElement('li'),b=document.createElement('button');
  li.textContent=`${t.d} | ${t.note} | ${t.r}R `;b.textContent='سڕینەوە';b.onclick=()=>{trades.splice(i,1);save('trades',trades);journal()};li.append(b);ul.append(li)})}
$('#jf').onsubmit=e=>{e.preventDefault();trades.unshift({d:new Date().toISOString().slice(0,10),note:$('#note').value,r:+$('#r').value});save('trades',trades);e.target.reset();journal()};
$('#export').onclick=()=>{const csv='\ufeffdate,note,R\n'+trades.map(t=>`${t.d},"${t.note.replace(/"/g,'""').replace(/^[=+\-@]/,"'$&")}",${t.r}`).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='snrz-journal.csv';a.click()};
journal();
lessons('');
// background colour (dark theme)
let bg=load('bg',0);const setBg=()=>document.documentElement.dataset.bg=bg;setBg();
$('#bg').onclick=()=>{bg=(bg+1)%3;setBg();save('bg',bg)};
// rating -> Netlify Forms
$('#rate').onsubmit=async e=>{e.preventDefault();const m=$('#rateMsg');
 try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(e.target)).toString()});
  if(!r.ok)throw 0;m.textContent='سوپاس، ڕەیتەکەت نێردرا.';e.target.reset()}
 catch{m.textContent='نەنێردرا. دوای بڵاوکردنەوە لە Netlify دووبارە هەوڵ بدەرەوە.'}};
