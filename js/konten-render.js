/* Menampilkan isi dari js/konten.js. Tidak perlu diedit. */
(function(){
var d=document,K=window.NBI_KONTEN||{};
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function hide(id){var s=d.getElementById(id);if(s)s.hidden=true}
function safeUrl(u){return /^(https?:\/\/|img\/|video\/|\.\/|\/)/.test(u||'')?u:''}

/* media sosial */
var Q=encodeURIComponent('Nurul Bayan Indonesia');
var FB={instagram:'https://www.instagram.com/explore/search/keyword/?q='+Q,youtube:'https://www.youtube.com/results?search_query='+Q,tiktok:'https://www.tiktok.com/search?q='+Q,facebook:'https://www.facebook.com/search/top?q='+Q};
var S=K.sosial||{},NAME={instagram:'Instagram',youtube:'YouTube',tiktok:'TikTok',facebook:'Facebook'};
var IC={
 instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
 youtube:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.3-1.3.4-2.5.4-3.8s-.1-2.5-.4-3.8z"/><path d="m10 15 5-3-5-3z" fill="currentColor" stroke="none"/></svg>',
 tiktok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2 4.3 5 4.5"/></svg>',
 facebook:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/></svg>'
};
d.querySelectorAll('[data-slot=sosial]').forEach(function(box){
 Object.keys(IC).forEach(function(k){var u=safeUrl(S[k])||FB[k];
  var a=el('a','soc');a.href=u;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',NAME[k]);a.title=NAME[k];a.innerHTML=IC[k];box.appendChild(a)})});

/* testimoni */
var T=K.testimoni||[],tl=d.getElementById('tm-list');
if(tl){if(!T.length)hide('testimoni');else T.forEach(function(t){
 var c=el('figure','tm reveal in');c.style.margin='0';c.appendChild(el('blockquote',null,t.teks||''));
 var w=el('div','who'),f=safeUrl(t.foto);if(f){var i=el('img');i.src=f;i.alt='';i.loading='lazy';w.appendChild(i)}
 var n=el('div');n.appendChild(el('b',null,t.nama||''));if(t.peran)n.appendChild(el('small',null,t.peran));w.appendChild(n);c.appendChild(w);tl.appendChild(c)})}

/* mitra */
var M=K.mitra||[],ml=d.getElementById('mitra-list');
if(ml){if(!M.length)hide('mitra');else M.forEach(function(t){
 var c=el('div','mt'),l=safeUrl(t.logo);if(l){var i=el('img');i.src=l;i.alt='Logo '+(t.nama||'');i.loading='lazy';c.appendChild(i)}
 c.appendChild(el('b',null,t.nama||''));if(t.kota)c.appendChild(el('small',null,t.kota));ml.appendChild(c)})}

/* galeri */
var G=K.galeri||[],gl=d.getElementById('gal-list');
if(gl){if(!G.length)hide('galeri');else G.forEach(function(t){var s=safeUrl(t.src);if(!s)return;
 var b=el('button');b.type='button';b.dataset.img=s;b.dataset.title=t.caption||t.alt||'';b.setAttribute('aria-label','Perbesar foto: '+(t.caption||t.alt||''));
 var i=el('img');i.src=s;i.alt=t.alt||t.caption||'';i.loading='lazy';i.decoding='async';b.appendChild(i);if(t.caption)b.appendChild(el('span',null,t.caption));gl.appendChild(b)})}

/* legalitas */
var L=K.legalitas||[],kv=d.getElementById('kv-legal');
if(kv)L.forEach(function(t){if(!t.label||!t.nilai)return;var r=el('div','kvr');r.appendChild(el('span',null,t.label));r.appendChild(el('b',null,t.nilai));kv.appendChild(r)});

/* wakaf: progres, rekening, laporan */
var W=K.wakaf||{},pg=d.getElementById('wk-progress');
if(pg&&W.target>0){pg.hidden=false;var pct=Math.max(0,Math.min(100,Math.round((W.terkumpul||0)/W.target*100)));
 d.getElementById('wk-meter').style.width=pct+'%';
 d.getElementById('wk-ptext').textContent=(W.terkumpul||0).toLocaleString('id-ID')+' dari '+W.target.toLocaleString('id-ID')+' paket ('+pct+'%)'}
var R=W.rekening||{},rb=d.getElementById('wk-rek');
if(rb&&R.bank&&R.nomor){rb.hidden=false;d.getElementById('wk-bank').textContent='Transfer melalui '+R.bank;d.getElementById('wk-no').textContent=R.nomor;
 d.getElementById('wk-an').textContent=R.atasNama?'a.n. '+R.atasNama:'';d.getElementById('wk-copy').dataset.copy=String(R.nomor).replace(/\s/g,'')}
var lp=d.getElementById('wk-laporan');if(lp){var u=safeUrl(W.laporan);if(u){lp.hidden=false;lp.href=u}}

/* menu bagian: sembunyikan tautan ke bagian yang kosong, lalu aktifkan penyorotan */
d.querySelectorAll('.subnav a').forEach(function(a){var h=a.getAttribute('href');if(h&&h.charAt(0)==='#'){var t=d.getElementById(h.slice(1));if(!t||t.hidden)a.hidden=true}});
if(window.NBI_spy)window.NBI_spy();
})();
