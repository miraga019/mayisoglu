/* MayisOglu – shared behaviour for all pages */
(function(){
'use strict';
/* Web3Forms access key: replace the text between the quotes */
var KEY='d010a59a-c56d-446d-a268-64330f801c98';
var root=document.documentElement,$=function(id){return document.getElementById(id)};
var LANGS=['de','en','ru','az'],L=window.LANG||{};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}

/* ---------- language: German is written in the HTML, other languages come from lang.js ---------- */
var els=[].slice.call(document.querySelectorAll('[data-i18n]'));
els.forEach(function(e){e.dataset.de=e.textContent;if(e.tagName==='OPTION')e.value=e.textContent});
function tr(e,l){var k=e.dataset.de;return l==='de'?k:((L[k]||{})[l]||k)}
function setLang(l){
  if(LANGS.indexOf(l)<0)l='de';
  els.forEach(function(e){e.textContent=tr(e,l)});
  root.lang=l;var s=$('lang');if(s)s.value=l;put('lang',l);
}
var q=new URLSearchParams(location.search).get('lang');
var start=LANGS.indexOf(q)>=0?q:(LANGS.indexOf(get('lang'))>=0?get('lang'):'de');
if($('lang'))$('lang').onchange=function(){setLang(this.value)};
if(start!=='de')setLang(start);else if($('lang'))$('lang').value='de';

/* ---------- dark mode (light by default) ---------- */
var tb=$('theme');
var SUN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
    MOON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/></svg>';
function setDark(on){root.classList.toggle('dark',on);if(tb){tb.innerHTML=on?SUN:MOON;tb.setAttribute('aria-pressed',on)}}
setDark(get('theme')==='dark');
if(tb)tb.onclick=function(){var on=!root.classList.contains('dark');setDark(on);put('theme',on?'dark':'light')};

/* ---------- menu, form, links ---------- */
var nav=document.querySelector('nav'),menu=$('menu'),f=document.querySelector('form');
if(menu&&nav){menu.onclick=function(){nav.classList.toggle('open')};nav.onclick=function(){nav.classList.remove('open')}}
if(f){
  document.querySelectorAll('[data-job]').forEach(function(l){l.onclick=function(){if(f.Position)f.Position.selectedIndex=l.dataset.job}});
  document.querySelectorAll('[data-s]').forEach(function(a){a.onclick=function(){if(f.Service)f.Service.selectedIndex=a.dataset.s}});
  var MSG={
    ok:{de:'Vielen Dank! Ihre Nachricht wurde gesendet.',en:'Thank you! Your message has been sent.',ru:'Спасибо! Ваше сообщение отправлено.',az:'Təşəkkür edirik! Mesajınız göndərildi.'},
    err:{de:'Senden fehlgeschlagen. Bitte schreiben Sie an info@mayisoglu.de.',en:'Sending failed. Please write to info@mayisoglu.de.',ru:'Не удалось отправить. Напишите на info@mayisoglu.de.',az:'Göndərmək alınmadı. info@mayisoglu.de ünvanına yazın.'}};
  var note=document.createElement('p');note.className='full';note.setAttribute('role','status');note.style.cssText='margin:0;font-weight:600';f.appendChild(note);
  var say=function(k){note.textContent=MSG[k][root.lang]||MSG[k].de};
  f.onsubmit=function(e){e.preventDefault();
    var fields=Array.from(new FormData(f));
    var subject=f.dataset.mail?f.dataset.mail+(f.Position?': '+f.Position.value:''):'Angebot / Quote: '+(f.Service?f.Service.value:'');
    /* as long as no key is entered, the visitor's email program is used */
    if(KEY.indexOf('BURAYA')===0){
      var body=fields.map(function(x){return x.join(': ')}).join('\n');
      location.href='mailto:info@mayisoglu.de?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);return}
    var data={access_key:KEY,subject:subject,from_name:'mayisoglu.de'};
    fields.forEach(function(x){data[x[0]]=x[1]});
    if(data.Email)data.replyto=data.Email;
    var btn=f.querySelector('button:not([type="button"])');if(btn)btn.disabled=true;note.textContent='';
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json()})
      .then(function(r){if(!r.success)throw 0;f.reset();say('ok')})
      .catch(function(){say('err')})
      .then(function(){if(btn)btn.disabled=false})};
}

/* ---------- scroll: progress bar, back-to-top, active menu item ---------- */
var up=$('up'),bar=$('bar'),links=nav?[].slice.call(nav.querySelectorAll('a[href^="#"]')):[];
function onScroll(){
  var max=document.documentElement.scrollHeight-innerHeight;
  if(bar)bar.style.width=(max>0?scrollY/max*100:0)+'%';
  if(up)up.hidden=scrollY<500;
  if(links.length){var cur=links[0];links.forEach(function(a){var s=document.querySelector(a.hash);if(s&&s.getBoundingClientRect().top<140)cur=a});links.forEach(function(a){a.classList.toggle('on',a===cur)})}
}
if(up||bar||links.length){addEventListener('scroll',onScroll,{passive:true});onScroll()}
if(up)up.onclick=function(){scrollTo({top:0})};

/* ---------- counting numbers ---------- */
if('IntersectionObserver' in window&&!reduce){
  var cio=new IntersectionObserver(function(list){list.forEach(function(x){
    if(!x.isIntersecting)return;cio.unobserve(x.target);
    var el=x.target,txt=el.textContent,end=parseInt(txt.replace('.','')),suf=txt.slice(-1),t0=performance.now();
    requestAnimationFrame(function step(now){var p=Math.min((now-t0)/1400,1);el.textContent=p<1?Math.max(0,Math.round(end*p))+suf:txt;if(p<1)requestAnimationFrame(step)})})},{threshold:.6});
  document.querySelectorAll('[data-n]').forEach(function(el){if(el.textContent.indexOf('/')<0)cio.observe(el)});
}

/* ---------- button ripple ---------- */
document.addEventListener('pointerdown',function(e){
  var b=e.target.closest&&e.target.closest('button,.btn');if(!b||reduce)return;
  var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='rip';
  s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
  b.appendChild(s);setTimeout(function(){s.remove()},600)});

/* ---------- words fly in and join together ---------- */
function assemble(el,wait){
  wait=wait||0;var words=el.textContent.split(' ');el.textContent='';
  var runs=words.map(function(w,i){var s=document.createElement('span');s.className='word';s.textContent=w;el.append(s,' ');
    var from=el.closest('.hero2')?'translateX(-80px)':'translate('+(i%2?90:-90)+'px,'+(i%3?50:-50)+'px) rotate('+(i%2?12:-12)+'deg)';
    return s.animate([{opacity:0,transform:from},{opacity:1,transform:'none'}],{duration:900,delay:wait+i*140,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}).finished});
  Promise.all(runs).then(function(){el.textContent=tr(el,root.lang)}).catch(function(){})
}
if(!reduce&&document.body.animate){
  var h1=document.querySelector('.hero2 h1'),hp=document.querySelector('.hero2 p');
  if(h1)assemble(h1);if(hp)assemble(hp,h1?h1.children.length*140+400:0);
  if('IntersectionObserver' in window){var seen=new IntersectionObserver(function(list){list.forEach(function(x){if(x.isIntersecting){seen.unobserve(x.target);assemble(x.target,0)}})},{threshold:.8});
    document.querySelectorAll('h2[data-i18n]').forEach(function(h){seen.observe(h)})}
}

/* ---------- animated location map ---------- */
var cv=document.querySelector('canvas.map');
if(cv){
  var cx=cv.getContext('2d'),cities=[['Erftstadt',6.8,50.8],['Hamburg',10,53.55],['Berlin',13.4,52.5],['Frankfurt',8.7,50.1],['München',11.6,48.15],['Amsterdam',4.9,52.37],['Brüssel',4.35,50.85],['Paris',2.35,48.85],['Praha',14.4,50.08],['Zürich',8.55,47.37]];
  var draw=function(t){
    var w=cv.offsetWidth,h=cv.offsetHeight;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    cx.clearRect(0,0,w,h);cx.setLineDash([]);cx.lineWidth=1;cx.strokeStyle='rgba(90,140,75,.13)';cx.beginPath();
    for(var x=0;x<w;x+=48){cx.moveTo(x,0);cx.lineTo(x,h)}for(var y=0;y<h;y+=48){cx.moveTo(0,y);cx.lineTo(w,y)}cx.stroke();
    var pts=cities.map(function(c){return[c[0],w*(.06+.86*(c[1]-2)/13),h*(.07+.86*(54-c[2])/7)]}),hx=pts[0][1],hy=pts[0][2];
    pts.slice(1).forEach(function(p,i){var x=p[1],y=p[2],mx=(hx+x)/2,my=(hy+y)/2-45;
      cx.beginPath();cx.moveTo(hx,hy);cx.quadraticCurveTo(mx,my,x,y);cx.setLineDash([6,8]);cx.lineDashOffset=-t/60;cx.strokeStyle='rgba(76,160,40,.4)';cx.lineWidth=1.5;cx.stroke();
      var k=(t/6000+i*.17)%1,at=function(a,b,d){return(1-k)*(1-k)*a+2*k*(1-k)*b+k*k*d};
      cx.beginPath();cx.arc(at(hx,mx,x),at(hy,my,y),4.5,0,7);cx.fillStyle='rgba(80,170,35,.9)';cx.fill()});
    cx.setLineDash([]);cx.font='600 12px Barlow,sans-serif';
    pts.forEach(function(p,i){var x=p[1],y=p[2],s=i?1:1.6,pulse=(t/1800+i*.13)%1;
      cx.beginPath();cx.arc(x,y,4+pulse*18*s,0,7);cx.strokeStyle='rgba(76,160,40,'+.5*(1-pulse)+')';cx.stroke();
      cx.beginPath();cx.moveTo(x,y);cx.bezierCurveTo(x-12*s,y-13*s,x-7*s,y-22*s,x,y-22*s);cx.bezierCurveTo(x+7*s,y-22*s,x+12*s,y-13*s,x,y);cx.fillStyle=i?'rgba(60,140,35,.55)':'#3f9a28';cx.fill();
      cx.beginPath();cx.arc(x,y-15*s,3*s,0,7);cx.fillStyle='#fff';cx.fill();
      cx.fillStyle='rgba(95,135,85,.85)';cx.fillText(p[0],x+9*s,y+4)});
    if(!reduce)requestAnimationFrame(draw)};
  requestAnimationFrame(draw);
}

/* ---------- "How we work": build the plan step by step ---------- */
var flow=document.querySelector('.flow');
if(flow){
  [].slice.call(flow.children).forEach(function(li,i){li.style.setProperty('--i',i)});
  if('IntersectionObserver' in window&&!reduce){flow.classList.add('plan');
    var fo=new IntersectionObserver(function(x){if(x[0].isIntersecting){flow.classList.add('go');fo.disconnect()}},{threshold:.2});fo.observe(flow)}
}

/* ---------- background video with pause button ---------- */
var bv=document.querySelector('.bgv'),vb=$('vbtn');
if(bv){
  bv.muted=true;var stopped=false;
  var go=function(){if(!stopped&&bv.paused)bv.play().catch(function(){})};
  go();bv.addEventListener('canplay',go);['pointerdown','scroll','keydown'].forEach(function(x){addEventListener(x,go,{passive:true})});
  document.addEventListener('visibilitychange',go);
  if(vb)vb.onclick=function(){stopped=!bv.paused;if(stopped)bv.pause();else bv.play();vb.textContent=stopped?'▶':'❚❚'};
}

/* ---------- footer city skyline with animated MayisOglu trucks ---------- */
var ft=document.querySelector('footer');
if(ft&&!document.querySelector('.fsky')){
  var sky=document.createElement('div');sky.className='fsky';sky.setAttribute('aria-hidden','true');
  sky.innerHTML='<svg viewBox="0 0 1440 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">'
    /* lamps */
    +'<g class="lm"><path d="M120 112V72M114 72h12"/><path d="M510 112V70M504 70h12"/><path d="M930 112V72M924 72h12"/><path d="M1320 112V70M1314 70h12"/></g>'
    +'<g class="lb"><circle cx="120" cy="70" r="3"/><circle cx="510" cy="68" r="3"/><circle cx="930" cy="70" r="3"/><circle cx="1320" cy="68" r="3"/></g>'
    /* buildings */
    +'<g><rect class="b1" x="160" y="54" width="76" height="58" rx="3"/><rect class="b2" x="244" y="34" width="66" height="78" rx="3"/><rect class="b3" x="318" y="62" width="58" height="50" rx="3"/>'
    +'<rect class="b2" x="560" y="44" width="90" height="68" rx="3"/><rect class="b1" x="658" y="26" width="72" height="86" rx="3"/><rect class="b3" x="738" y="58" width="64" height="54" rx="3"/>'
    +'<rect class="b1" x="980" y="38" width="84" height="74" rx="3"/><rect class="b3" x="1072" y="56" width="74" height="56" rx="3"/><rect class="b2" x="1154" y="46" width="66" height="66" rx="3"/>'
    /* roofs/warehouses */
    +'<path class="b2" d="M555 44h100l-10-10h-80z"/><path class="b1" d="M975 38h94l-12-12h-70z"/></g>'
    /* windows */
    +'<g class="bw">'
    +'<rect x="172" y="66" width="12" height="12" rx="1"/><rect x="192" y="66" width="12" height="12" rx="1"/><rect x="212" y="66" width="12" height="12" rx="1"/>'
    +'<rect x="172" y="86" width="12" height="12" rx="1"/><rect x="212" y="86" width="12" height="12" rx="1"/>'
    +'<rect x="258" y="46" width="14" height="14" rx="1"/><rect x="282" y="46" width="14" height="14" rx="1"/><rect x="258" y="68" width="14" height="14" rx="1"/><rect x="282" y="68" width="14" height="14" rx="1"/>'
    +'<rect x="576" y="56" width="16" height="12" rx="1"/><rect x="600" y="56" width="16" height="12" rx="1"/><rect x="624" y="56" width="16" height="12" rx="1"/>'
    +'<rect x="672" y="38" width="16" height="14" rx="1"/><rect x="698" y="38" width="16" height="14" rx="1"/><rect x="672" y="60" width="16" height="14" rx="1"/><rect x="698" y="60" width="16" height="14" rx="1"/>'
    +'<rect x="996" y="52" width="16" height="14" rx="1"/><rect x="1020" y="52" width="16" height="14" rx="1"/><rect x="1040" y="52" width="12" height="14" rx="1"/>'
    +'<rect x="1088" y="70" width="14" height="12" rx="1"/><rect x="1112" y="70" width="14" height="12" rx="1"/>'
    +'<rect x="1168" y="60" width="14" height="14" rx="1"/><rect x="1192" y="60" width="14" height="14" rx="1"/>'
    +'</g>'
    /* trees */
    +'<g><rect class="tk" x="62" y="92" width="6" height="20"/><circle class="tr1" cx="65" cy="80" r="16"/>'
    +'<rect class="tk" x="415" y="94" width="6" height="18"/><circle class="tr2" cx="418" cy="82" r="15"/>'
    +'<rect class="tk" x="448" y="90" width="7" height="22"/><circle class="tr1" cx="451.5" cy="76" r="18"/>'
    +'<rect class="tk" x="852" y="92" width="6" height="20"/><circle class="tr2" cx="855" cy="79" r="16"/>'
    +'<rect class="tk" x="1264" y="92" width="7" height="20"/><circle class="tr1" cx="1267.5" cy="78" r="17"/>'
    +'<rect class="tk" x="1376" y="94" width="6" height="18"/><circle class="tr2" cx="1379" cy="82" r="15"/></g>'
    /* vehicle 1: large MO cargo truck driving left */
    +'<g class="drv-l" transform="translate(0,72)">'
    +'<rect x="44" y="0" width="118" height="33" rx="4" fill="#2f7d1c"/>'
    +'<rect x="50" y="6" width="106" height="21" rx="2" fill="#fff" opacity=".16"/>'
    +'<text x="103" y="22" text-anchor="middle" font-family="Barlow Semi Condensed,Arial,sans-serif" font-weight="700" font-size="16" fill="#fff" letter-spacing="1">MO</text>'
    +'<path d="M40 8H18l-10 12v13h32z" fill="#0f2e14"/>'
    +'<path d="M36 12H21l-7 9h22z" fill="#8cc63f" opacity=".8"/>'
    +'<rect x="40" y="28" width="122" height="5" fill="#0f2e14"/>'
    +'<circle cx="24" cy="34" r="7" fill="#17241a"/><circle cx="24" cy="34" r="3" fill="#dfe9d8"/>'
    +'<circle cx="68" cy="34" r="7" fill="#17241a"/><circle cx="68" cy="34" r="3" fill="#dfe9d8"/>'
    +'<circle cx="142" cy="34" r="7" fill="#17241a"/><circle cx="142" cy="34" r="3" fill="#dfe9d8"/>'
    +'</g>'
    /* vehicle 2: white MO Sprinter van driving left */
    +'<g class="drv-l2" transform="translate(0,80)">'
    +'<path d="M22 4h68a4 4 0 014 4v18H4v-9L18 4z" fill="#fff" stroke="#2f7d1c" stroke-width="2"/>'
    +'<path d="M20 7l-10 9h14V7z" fill="#8cc63f"/>'
    +'<rect x="30" y="18" width="62" height="3" fill="#8cc63f"/>'
    +'<text x="58" y="16" text-anchor="middle" font-family="Barlow Semi Condensed,Arial,sans-serif" font-weight="700" font-size="11" fill="#2f7d1c">MO</text>'
    +'<circle cx="22" cy="26" r="6" fill="#17241a"/><circle cx="22" cy="26" r="2.5" fill="#fff"/>'
    +'<circle cx="76" cy="26" r="6" fill="#17241a"/><circle cx="76" cy="26" r="2.5" fill="#fff"/>'
    +'</g>'
    /* vehicle 3: green delivery truck driving right */
    +'<g class="drv-r" transform="translate(0,78)">'
    +'<rect x="0" y="2" width="70" height="26" rx="3" fill="#8cc63f"/>'
    +'<text x="35" y="19" text-anchor="middle" font-family="Barlow Semi Condensed,Arial,sans-serif" font-weight="700" font-size="13" fill="#0f2e14">MO</text>'
    +'<path d="M72 8h20l8 11v9H72z" fill="#2f7d1c"/>'
    +'<path d="M76 11h13l6 7H76z" fill="#fff" opacity=".85"/>'
    +'<circle cx="18" cy="28" r="6" fill="#17241a"/><circle cx="18" cy="28" r="2.5" fill="#dfe9d8"/>'
    +'<circle cx="84" cy="28" r="6" fill="#17241a"/><circle cx="84" cy="28" r="2.5" fill="#dfe9d8"/>'
    +'</g>'
    /* road strip */
    +'<rect class="rd" x="0" y="112" width="1440" height="8"/>'
    +'</svg>';
  ft.appendChild(sky);
}
})();
