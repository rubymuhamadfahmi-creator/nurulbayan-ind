/* Skrip umum semua halaman. Aman dipakai walau elemen tertentu tidak ada di halaman. */
(function(){
var d=document,root=d.documentElement,nav=d.getElementById('nav'),menu=d.getElementById('menu'),bg=d.getElementById('burger');

/* tautan lama (#dauroh, #harga, dst.) dari versi satu halaman -> halaman Dauroh */
if(d.body.dataset.page==='home'){
 var h=decodeURIComponent(location.hash.slice(1));
 if(['dauroh','apa','paket','harga','ketentuan','daftar'].indexOf(h)>-1){location.replace('dauroh.html'+(h==='dauroh'?'':'#'+h));return}
}

/* navigasi */
function sc(){if(nav)nav.classList.toggle('scrolled',scrollY>20)}sc();addEventListener('scroll',sc,{passive:true});
if(bg&&menu){
 bg.addEventListener('click',function(){var o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',String(o))});
 menu.addEventListener('click',function(e){if(e.target.closest('a')){menu.classList.remove('open');bg.setAttribute('aria-expanded','false')}});
}

/* tema */
var K='nbi-theme';try{var s=localStorage.getItem(K);if(s==='light'||s==='dark')root.setAttribute('data-theme',s)}catch(e){}
var th=d.getElementById('theme');
if(th)th.addEventListener('click',function(){var dk=root.getAttribute('data-theme')==='dark'||(root.getAttribute('data-theme')==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches),n=dk?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem(K,n)}catch(e){}});
var yr=d.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

/* animasi muncul, hitung angka, sorot menu bagian */
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window){
 var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.12});
 d.querySelectorAll('.reveal').forEach(function(x){ro.observe(x)});
 var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,t=+el.getAttribute('data-n'),pre=el.getAttribute('data-pre')||'',t0=performance.now();if(rm)return;(function f(n){var k=Math.min(1,(n-t0)/1400),v=Math.round(t*(1-Math.pow(1-k,3)));el.textContent=pre+v.toLocaleString('id-ID');if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
 d.querySelectorAll('[data-n]').forEach(function(x){co.observe(x)});
 window.NBI_spy=function(){
  var links=[].slice.call(d.querySelectorAll('.subnav a')).filter(function(a){return !a.hidden}),map={};
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
  links.forEach(function(a){var t=null;try{t=d.querySelector(a.getAttribute('href'))}catch(x){}if(t)so.observe(t)});
 };
}else{d.querySelectorAll('.reveal').forEach(function(x){x.classList.add('in')})}


/* ===== animasi teks =====
   Memakai GSAP (ScrollTrigger + ScrambleText) bila berhasil dimuat dalam ±1,8 detik.
   Bila tidak (internet lambat / CDN gangguan), otomatis memakai versi CSS/JS biasa. Tulisan tetap terbaca. */
var GS_BASE='https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/'; /* ganti ke 'js/vendor/' bila file GSAP disimpan sendiri */
var gsReady=new Promise(function(res){
 if(rm||!('IntersectionObserver' in window)){res(false);return}
 var files=['gsap.min.js','ScrollTrigger.min.js','ScrambleTextPlugin.min.js'],n=0,fin=false,tm;
 function end(ok){if(fin)return;fin=true;clearTimeout(tm);
  if(ok&&window.gsap&&window.ScrollTrigger&&window.ScrambleTextPlugin){try{gsap.registerPlugin(ScrollTrigger,ScrambleTextPlugin);res(true);return}catch(e){}}
  res(false)}
 tm=setTimeout(function(){end(false)},1800);
 files.forEach(function(f){var s=d.createElement('script');s.src=GS_BASE+f;s.async=false;s.onload=function(){if(++n===files.length)end(true)};s.onerror=function(){end(false)};d.head.appendChild(s)});
});

/* judul hero: huruf naik bergantian (sekali saat halaman dibuka) */
var h1=d.querySelector('.hero h1');
if(h1){
 if(rm){h1.classList.add('nbi-ok')}
 else{(function(){
  var label=h1.textContent.replace(/\s+/g,' ').trim(),idx=0;h1.setAttribute('aria-label',label);
  /* tanda baca yang menempel pada elemen (mis. "mudah,") dijaga satu baris */
  [].slice.call(h1.childNodes).forEach(function(n){var p=n.previousSibling;
   if(n.nodeType===3&&p&&p.nodeType===1&&/^\S/.test(n.nodeValue)){var lead=n.nodeValue.match(/^\S+/)[0],nb=d.createElement('span');nb.className='nb';
    h1.insertBefore(nb,p);nb.appendChild(p);nb.appendChild(d.createTextNode(lead));n.nodeValue=n.nodeValue.slice(lead.length)}});
  (function walk(node){[].slice.call(node.childNodes).forEach(function(n){
   if(n.nodeType===3){var fr=d.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach(function(p){if(!p)return;
     if(/^\s+$/.test(p)){fr.appendChild(d.createTextNode(' '));return}
     var w=d.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');
     Array.from(p).forEach(function(ch){var c=d.createElement('span');c.className='c';c.textContent=ch;c.style.setProperty('--i',idx++);w.appendChild(c)});
     fr.appendChild(w)});
    n.parentNode.replaceChild(fr,n)}
   else if(n.nodeType===1){walk(n)}})})(h1);
  h1.classList.add('split-ready');
  /* gradasi tetap menyambung walau tiap huruf terpisah */
  var grad=function(){h1.querySelectorAll('.g').forEach(function(g){var ws=[].slice.call(g.querySelectorAll('.w')),ln=[];
   ws.forEach(function(w){var t=Math.round(w.getBoundingClientRect().top),L=ln.filter(function(l){return Math.abs(l.t-t)<6})[0];if(!L){L={t:t,w:[]};ln.push(L)}L.w.push(w)});
   ln.forEach(function(L){var f=L.w[0].getBoundingClientRect().left,e=L.w[L.w.length-1].getBoundingClientRect().right;
    L.w.forEach(function(w){w.querySelectorAll('.c').forEach(function(c){c.style.setProperty('--gw',(e-f)+'px');c.style.setProperty('--gx',(f-c.getBoundingClientRect().left)+'px')})})})})};
  var go=function(g){grad();h1.classList.add('nbi-ok');
   if(g){try{h1.classList.add('gs');gsap.fromTo(h1.querySelectorAll('.c'),{yPercent:118},{yPercent:0,duration:.95,ease:'power4.out',stagger:.03,delay:.1});return}catch(e){h1.classList.remove('gs')}}
   requestAnimationFrame(function(){requestAnimationFrame(function(){h1.classList.add('go')})})};
  var fr=Promise.race([d.fonts&&d.fonts.ready?d.fonts.ready:Promise.resolve(),new Promise(function(r){setTimeout(r,900)})]);
  Promise.all([fr,gsReady]).then(function(r){go(r[1])});
  var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(grad,150)});
 })()}
}

/* judul bagian: huruf diacak sebentar lalu tersusun jadi teks asli */
if(!rm&&'IntersectionObserver' in window){
 var LW='abcdefghijklmnopqrstuvwxyz',UP='ABCDEFGHIJKLMNOPQRSTUVWXYZ',so2=null;
 var heads=[].slice.call(d.querySelectorAll('main section:not(.hero) h2')).filter(function(h){return !h.children.length&&h.textContent.trim().length>3});
 var rnd=function(T){return T.replace(/[A-Za-z]/g,function(ch){var s=ch===ch.toUpperCase()?UP:LW;return s.charAt(Math.floor(Math.random()*26))})};
 var scr=function(el){var T=el.getAttribute('aria-label')||el.textContent,n=T.length,t0=performance.now(),dur=850,at=[];
  el.style.minHeight=el.offsetHeight+'px';
  for(var i=0;i<n;i++)at.push(i/n*dur*.7+Math.random()*dur*.3);
  (function f(now){var e=now-t0,s='',done=true;
   for(var i=0;i<n;i++){var ch=T.charAt(i);
    if(e>=at[i]||!/[A-Za-z]/.test(ch))s+=ch;
    else{done=false;var set=ch===ch.toUpperCase()?UP:LW;s+=set.charAt(Math.floor(Math.random()*26))}}
   el.textContent=s;
   if(done||e>dur+200){el.textContent=T;el.style.minHeight=''}else requestAnimationFrame(f)})(t0)};
 var vanilla=function(h){if(!so2)so2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){so2.unobserve(e.target);scr(e.target)}})},{threshold:.35});so2.observe(h)};
 gsReady.then(function(g){heads.forEach(function(h){var T=h.textContent;h.setAttribute('aria-label',T);
  if(g){try{ScrollTrigger.create({trigger:h,start:'top 88%',once:true,onEnter:function(){
    h.style.minHeight=h.offsetHeight+'px';h.textContent=rnd(T);
    gsap.to(h,{duration:1,ease:'none',scrambleText:{text:T,chars:'upperAndLowerCase',speed:.6,revealDelay:.1,tweenLength:false},onComplete:function(){h.textContent=T;h.style.minHeight=''}})}});return}catch(e){h.textContent=T}}
  vanilla(h)})});
}

/* pita teks berjalan: GSAP, melaju sedikit lebih cepat saat halaman digulir */
var mqEl=d.querySelector('.mq'),mqTr=d.querySelector('.mq-track');
if(mqEl&&mqTr){gsReady.then(function(g){if(!g)return;try{
 var tw=gsap.to(mqTr,{xPercent:-50,duration:80,ease:'none',repeat:-1});mqEl.classList.add('gs');
 ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){var v=Math.abs(s.getVelocity());tw.timeScale(1+Math.min(v/300,6));gsap.to(tw,{timeScale:1,duration:1.4,ease:'power2.out',overwrite:true})}});
 mqEl.addEventListener('mouseenter',function(){tw.pause()});mqEl.addEventListener('mouseleave',function(){tw.resume()});
}catch(e){mqEl.classList.remove('gs')}})}

/* video latar hero */
var hb=d.querySelector('.hbg');
if(hb&&hb.dataset.src&&!rm){hb.src=hb.dataset.src;hb.addEventListener('canplay',function(){hb.classList.add('on');hb.play()['catch'](function(){})})}

/* pemutar video / foto */
var m=d.getElementById('vm'),b=d.getElementById('vbody');
if(m&&b){
 m.addEventListener('close',function(){b.textContent=''});
 var vx=d.getElementById('vx');if(vx)vx.addEventListener('click',function(){m.close()});
 m.addEventListener('click',function(e){if(e.target===m)m.close()});
 d.addEventListener('click',function(e){
  var t=e.target.closest('[data-video],[data-img]');if(!t)return;b.textContent='';var el;
  if(t.hasAttribute('data-img')){el=d.createElement('img');el.src=t.dataset.img;el.alt=t.dataset.title||''}
  else if(t.dataset.yt){el=d.createElement('iframe');el.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(t.dataset.yt)+'?autoplay=1&rel=0';el.title=t.dataset.title;el.allow='autoplay; encrypted-media; picture-in-picture';el.allowFullscreen=true}
  else if(t.dataset.mp4){el=d.createElement('video');el.src=t.dataset.mp4;el.controls=true;el.autoplay=true;el.playsInline=true}
  else{el=d.createElement('p');el.className='vsoon';el.textContent=t.dataset.title+' — video segera hadir.'}
  b.appendChild(el);m.showModal()});
}

/* harga buku per paket dauroh */
var tb=[].slice.call(d.querySelectorAll('.ptabs button[data-k]')),rw=[].slice.call(d.querySelectorAll('.prow'));
if(tb.length&&rw.length){
 var C={A:'Paket 3 Hari · Pengenalan Metode Nurul Bayan',B:'Paket 4 Hari · Pengenalan Mendalam',C:'Paket 4 Hari · Metode dan Cara Pengajaran',D:'Paket 7 Hari · Pelatihan Lengkap'};
 var sel=function(k){var t=0;tb.forEach(function(x){x.setAttribute('aria-selected',String(x.dataset.k===k))});rw.forEach(function(r){var on=r.dataset.in.indexOf(k)>-1;r.classList.toggle('off',!on);if(on)t+=+r.dataset.p});d.getElementById('pcap').textContent=C[k];d.getElementById('ptot').textContent='Rp '+t.toLocaleString('id-ID')};
 tb.forEach(function(x){x.addEventListener('click',function(){sel(x.dataset.k)})});sel('D');
}

/* kalkulator wakaf */
var c=d.getElementById('wk-calc');
if(c){
 var P=+c.dataset.price,WA=c.dataset.wa,q=d.getElementById('wk-qty'),tot=d.getElementById('wk-total'),go=d.getElementById('wk-go');
 var set=function(n){n=parseInt(n,10);if(!(n>=1))n=1;if(n>100000)n=100000;q.value=n;var t='Rp '+(n*P).toLocaleString('id-ID');tot.textContent=t;
  go.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Assalamualaikum, saya ingin berwakaf '+n+' paket buku Fathurrahman ('+t+'). Mohon info rekening dan langkah selanjutnya.')};
 c.querySelectorAll('[data-step]').forEach(function(x){x.addEventListener('click',function(){set((parseInt(q.value,10)||1)+(+x.dataset.step))})});
 c.querySelectorAll('[data-set]').forEach(function(x){x.addEventListener('click',function(){set(x.dataset.set)})});
 q.addEventListener('input',function(){if(q.value!=='')set(q.value)});q.addEventListener('blur',function(){set(q.value)});
 set(q.value||3);
}

/* tombol salin */
d.addEventListener('click',function(e){var t=e.target.closest('[data-copy]');if(!t)return;var v=t.dataset.copy,o=t.textContent;
 var ok=function(){t.textContent='Tersalin ✓';setTimeout(function(){t.textContent=o},1800)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(ok,function(){});
});
})();
