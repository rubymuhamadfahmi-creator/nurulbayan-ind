/* Menampilkan artikel dari js/artikel.js. Tidak perlu diedit. */
(function(){
var d=document,ROOT=d.documentElement;
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function $(id){return d.getElementById(id)}
function safeUrl(u){return /^(https?:\/\/|img\/|artikel-pdf\/|\.\/|\/)/.test(u||'')?u:''}
function slug(s){return String(s||'').toLowerCase().replace(/[’'`"]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'artikel'}
function isArabic(s){var a=(s.match(/[\u0600-\u06FF]/g)||[]).length,l=(s.match(/[A-Za-z\u0600-\u06FF]/g)||[]).length;return l>0&&a/l>.6}
function plain(t){return String(t||'').replace(/^#{1,3}\s+/gm,'').replace(/^[-*>]\s+/gm,'').replace(/^\d+\.\s+/gm,'').replace(/\*\*|\*/g,'').replace(/^---$/gm,'').replace(/\s+/g,' ').trim()}
function fmtDate(s){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');if(!m)return '';var dt=new Date(+m[1],+m[2]-1,+m[3]);try{return dt.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}catch(e){return s}}
function words(t){var p=plain(t);return p?p.split(' ').length:0}
function minutes(a){var w=words(a.isi);return w?Math.max(1,Math.round(w/200)):0}
function excerpt(a){if(a.ringkasan)return a.ringkasan;var p=plain(a.isi);return p.length>170?p.slice(0,167).replace(/\s+\S*$/,'')+'…':p}

/* teks → elemen (tanpa innerHTML, jadi aman) */
function inline(parent,txt){var re=/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g,last=0,m;
 while((m=re.exec(txt))){if(m.index>last)parent.appendChild(d.createTextNode(txt.slice(last,m.index)));
  var t=m[0];parent.appendChild(t.charAt(1)==='*'?el('strong',null,t.slice(2,-2)):el('em',null,t.slice(1,-1)));last=m.index+t.length}
 if(last<txt.length)parent.appendChild(d.createTextNode(txt.slice(last)))}
function renderBody(box,text){box.textContent='';
 String(text||'').replace(/\r/g,'').split(/\n\s*\n/).forEach(function(b){b=b.replace(/^\s+|\s+$/g,'');if(!b)return;var L=b.split('\n'),n;
  if(/^---+$/.test(b)){box.appendChild(el('hr'));return}
  if(/^###\s+/.test(b)){n=el('h3');inline(n,b.replace(/^###\s+/,''));box.appendChild(n);return}
  if(/^##\s+/.test(b)){n=el('h2');inline(n,b.replace(/^##\s+/,''));box.appendChild(n);return}
  if(L.every(function(l){return /^[-*•]\s+/.test(l)})){n=el('ul');L.forEach(function(l){var li=el('li');inline(li,l.replace(/^[-*•]\s+/,''));n.appendChild(li)});box.appendChild(n);return}
  if(L.every(function(l){return /^\d+[.)]\s+/.test(l)})){n=el('ol');L.forEach(function(l){var li=el('li');inline(li,l.replace(/^\d+[.)]\s+/,''));n.appendChild(li)});box.appendChild(n);return}
  if(/^>\s?/.test(b)){n=el('blockquote');inline(n,L.map(function(l){return l.replace(/^>\s?/,'')}).join(' '));box.appendChild(n);return}
  n=el('p');if(isArabic(b)){n.className='ar';n.setAttribute('dir','rtl');n.setAttribute('lang','ar')}inline(n,b);box.appendChild(n)})}

window.NBI_ART={renderBody:renderBody,slug:slug,plain:plain,isArabic:isArabic};

var ALL=(window.NBI_ARTIKEL||[]).filter(function(a){return a&&a.judul&&(a.isi||safeUrl(a.pdf))}).map(function(a){
 var o={};for(var k in a)o[k]=a[k];o.id=slug(a.id||a.judul);return o});
ALL.sort(function(x,y){return String(y.tanggal||'').localeCompare(String(x.tanggal||''))});
var BYID={};ALL.forEach(function(a){BYID[a.id]=a});
function href(a){return 'artikel.html?id='+encodeURIComponent(a.id)}

/* menu & footer: sembunyikan bila belum ada artikel */
d.querySelectorAll('[data-art]').forEach(function(x){x.hidden=!ALL.length});

function card(a){
 var c=el('a','art-card reveal in');c.href=href(a);
 var cv=el('div','art-cover'),g=safeUrl(a.gambar);
 if(g){var i=el('img');i.src=g;i.alt='';i.loading='lazy';i.decoding='async';cv.appendChild(i)}else cv.appendChild(el('span','ph','ن'));
 if(safeUrl(a.pdf))cv.appendChild(el('span','art-badge','PDF'));
 c.appendChild(cv);
 var b=el('div','art-cbody');if(a.kategori)b.appendChild(el('span','art-cat',a.kategori));
 b.appendChild(el('h3',null,a.judul));var ex=excerpt(a);if(ex)b.appendChild(el('p',null,ex));
 var m=el('div','art-meta'),dt=fmtDate(a.tanggal);if(dt)m.appendChild(el('span',null,dt));var mn=minutes(a);if(mn)m.appendChild(el('span',null,mn+' menit baca'));
 b.appendChild(m);c.appendChild(b);return c}

/* beranda: artikel terbaru */
var home=$('art-home');
if(home){var sec=$('artikel');if(ALL.length){if(sec)sec.hidden=false;ALL.slice(0,3).forEach(function(a){home.appendChild(card(a))})}}

/* halaman artikel */
var list=$('art-list');if(!list)return;
var hero=$('art-hero'),read=$('art-read'),rel=$('art-related');
var qid=null;try{qid=new URLSearchParams(location.search).get('id')}catch(e){}
function setMeta(sel,attr,val){var m=d.querySelector(sel);if(m)m.setAttribute(attr,val)}

function showList(){
 var grid=$('art-grid'),empty=$('art-empty'),chips=$('art-chips'),q=$('art-q'),cat='';
 if(!ALL.length){grid.hidden=true;empty.hidden=false;$('art-tools').hidden=true;return}
 var cats=[];ALL.forEach(function(a){if(a.kategori&&cats.indexOf(a.kategori)<0)cats.push(a.kategori)});
 function paint(){var s=(q.value||'').toLowerCase().trim();grid.textContent='';var n=0;
  ALL.forEach(function(a){if(cat&&a.kategori!==cat)return;
   if(s&&(a.judul+' '+(a.kategori||'')+' '+(a.penulis||'')+' '+excerpt(a)+' '+plain(a.isi)).toLowerCase().indexOf(s)<0)return;grid.appendChild(card(a));n++});
  empty.hidden=n>0;if(!n){empty.querySelector('h3').textContent='Artikel tidak ditemukan';empty.querySelector('p').textContent='Coba kata kunci atau kategori lain.'}}
 function chip(label,val){var b=el('button',null,label);b.type='button';if(val===cat)b.className='on';b.onclick=function(){cat=val;[].forEach.call(chips.children,function(x){x.className=''});b.className='on';paint()};chips.appendChild(b)}
 if(cats.length>1){chip('Semua','');cats.forEach(function(c){chip(c,c)})}
 q.addEventListener('input',paint);paint()}

function showRead(a){
 list.hidden=true;read.hidden=false;if(hero)hero.classList.add('art-hero');
 var url=location.origin+location.pathname+'?id='+encodeURIComponent(a.id),dt=fmtDate(a.tanggal),mn=minutes(a);
 d.title=a.judul+' — Nurul Bayan Indonesia';
 setMeta('meta[name=description]','content',excerpt(a));setMeta('link[rel=canonical]','href',url);
 setMeta('meta[property="og:title"]','content',a.judul);setMeta('meta[property="og:description"]','content',excerpt(a));setMeta('meta[property="og:url"]','content',url);
 var g=safeUrl(a.gambar);if(g&&/^img\//.test(g)){var abs=location.origin+location.pathname.replace(/[^\/]*$/,'')+g;setMeta('meta[property="og:image"]','content',abs);setMeta('meta[name="twitter:image"]','content',abs)}
 var ld=el('script');ld.type='application/ld+json';ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:a.judul,datePublished:a.tanggal||undefined,author:{'@type':'Person',name:a.penulis||'Nurul Bayan Indonesia'},publisher:{'@type':'Organization',name:'Nurul Bayan Indonesia'},description:excerpt(a),mainEntityOfPage:url});d.head.appendChild(ld);
 /* hero */
 var h1=$('art-h1');h1.textContent=a.judul;h1.className='art-title';$('art-lead').textContent=a.ringkasan||'';if(!a.ringkasan)$('art-lead').hidden=true;
 var pill=$('art-pill');if(a.kategori){pill.lastChild.textContent=a.kategori}else pill.hidden=true;
 var cr=$('art-crumb');cr.textContent='';var a1=el('a',null,'Nurul Bayan Indonesia');a1.href='index.html';var a2=el('a',null,'Artikel');a2.href='artikel.html';
 cr.appendChild(a1);cr.appendChild(el('i',null,'/'));cr.appendChild(a2);cr.appendChild(el('i',null,'/'));cr.appendChild(el('span',null,a.judul.length>44?a.judul.slice(0,42)+'…':a.judul));
 var hm=$('art-hmeta');hm.textContent='';[a.penulis?'Oleh '+a.penulis:'',dt,mn?mn+' menit baca':''].forEach(function(t){if(t)hm.appendChild(el('span',null,t))});
 /* gambar */
 var fig=$('art-figure');if(g){var im=el('img');im.src=g;im.alt='';im.decoding='async';fig.appendChild(im);fig.hidden=false}
 /* isi */
 var body=$('art-text');if(a.isi)renderBody(body,a.isi);else{body.hidden=true;$('art-bar').hidden=true}
 /* ukuran huruf */
 var SZ=[.98,1.05,1.12,1.25,1.4],st=2;try{var sv=+localStorage.getItem('nbi-art-fs');if(sv>=0&&sv<SZ.length&&localStorage.getItem('nbi-art-fs')!==null)st=sv}catch(e){}
 function applyFs(){body.style.setProperty('--afs',SZ[st]+'rem');try{localStorage.setItem('nbi-art-fs',st)}catch(e){}}applyFs();
 $('art-fs-minus').onclick=function(){if(st>0){st--;applyFs()}};$('art-fs-plus').onclick=function(){if(st<SZ.length-1){st++;applyFs()}};
 $('art-print').onclick=function(){window.print()};
 /* PDF */
 var pf=safeUrl(a.pdf),pb=$('art-pdf');
 if(pf){pb.hidden=false;var fr=$('art-pdf-frame');fr.src=pf+'#view=FitH';fr.title='PDF: '+a.judul;
  $('art-pdf-open').href=pf;$('art-pdf-dl').href=pf;$('art-pdf-dl').setAttribute('download','');
  if(!a.isi)$('art-pdf-h').textContent='Baca artikel (PDF)'}
 /* bagikan */
 var msg=a.judul+' — Nurul Bayan Indonesia\n'+url;
 $('art-wa').href='https://wa.me/?text='+encodeURIComponent(msg);
 var cp=$('art-copy');cp.onclick=function(){function ok(){cp.textContent='Tautan tersalin ✓';setTimeout(function(){cp.textContent='Salin tautan'},1800)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(ok,function(){fallback()});else fallback();
  function fallback(){var t=el('textarea');t.value=url;t.style.position='fixed';t.style.opacity='0';d.body.appendChild(t);t.select();try{d.execCommand('copy');ok()}catch(e){}d.body.removeChild(t)}};
 /* progres baca */
 var pr=$('art-progress');if(pr&&a.isi){var tick=function(){var r=body.getBoundingClientRect(),tot=r.height-innerHeight*.5,p=tot>0?Math.min(1,Math.max(0,(-r.top+innerHeight*.2)/tot)):0;pr.style.width=(p*100)+'%'};addEventListener('scroll',tick,{passive:true});tick()}
 /* terkait */
 var others=ALL.filter(function(x){return x.id!==a.id}),same=others.filter(function(x){return a.kategori&&x.kategori===a.kategori}),rest=others.filter(function(x){return same.indexOf(x)<0}),pick=same.concat(rest).slice(0,3);
 if(pick.length){rel.hidden=false;var rg=$('art-rel-grid');pick.forEach(function(x){rg.appendChild(card(x))})}
 scrollTo(0,0)}

if(qid){var a=BYID[slug(qid)];if(a)showRead(a);else{showList();var nf=$('art-notfound');if(nf)nf.hidden=false}}else showList();
})();
