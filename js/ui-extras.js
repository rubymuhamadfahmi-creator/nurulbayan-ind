/* =====================================================================
   UI TAMBAHAN — bilah info atas (tanggal WIB + kontak), navigasi bawah di HP,
   dan tombol kembali ke atas. Tidak mengubah data/konten; aman dihapus.
   Revisi: menyorot item aktif di navigasi bawah untuk semua halaman unit.
   ===================================================================== */
(function(){
 var d=document;
 if(!d.getElementById('nav')||d.querySelector('.topbar'))return;
 var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function svg(p){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}

 /* 1. Bilah info atas */
 var tb=d.createElement('div');tb.className='topbar';
 tb.innerHTML='<div class="wrap"><span class="tb-date" id="tb-date"></span><span class="tb-r"><a href="https://wa.me/6281902422444" target="_blank" rel="noopener">WhatsApp 0819-0242-2444</a><i aria-hidden="true">·</i><span>Rengasdengklok, Karawang</span></span></div>';
 d.body.insertBefore(tb,d.body.firstChild);
 function tick(){
  var el=d.getElementById('tb-date');if(!el)return;
  try{
   var n=new Date();
   var t=n.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'});
   var h=n.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Jakarta'}).replace(':','.');
   el.textContent=t+', '+h+' WIB';
  }catch(e){el.textContent='Nurul Bayan Indonesia'}
 }
 tick();setInterval(tick,30000);

 /* 2. Navigasi bawah (HP) */
 var page=d.body.getAttribute('data-page')||'';
 var UNIT_PAGES=['akademi','dauroh','maktabah'];   /* halaman unit -> sorot "Program" */
 var items=[
  ['/','Beranda',svg('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),page==='home'],
  ['/#unit','Program',svg('<path d="M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-3a3 3 0 0 0-3 3"/>'),UNIT_PAGES.indexOf(page)>-1],
  ['wakaf','Wakaf',svg('<path d="M20.8 6.6a5 5 0 0 0-7.1 0L12 8.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 22l8.8-8.3a5 5 0 0 0 0-7.1z"/>'),page==='wakaf'],
  ['https://wa.me/6281902422444','Chat',svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.3A8.4 8.4 0 1 1 21 11.5z"/>'),false]
 ];
 var bn=d.createElement('nav');bn.className='bnav';bn.setAttribute('aria-label','Navigasi cepat');
 bn.innerHTML=items.map(function(i){
  var ext=/^https?:/.test(i[0]);
  return '<a href="'+i[0]+'"'+(i[3]?' aria-current="page"':'')+(ext?' target="_blank" rel="noopener" title="Chat WhatsApp"':'')+'>'+i[2]+'<span>'+i[1]+'</span></a>';
 }).join('');
 d.body.appendChild(bn);

 /* 3. Kembali ke atas */
 var up=d.createElement('button');up.type='button';up.className='totop';up.setAttribute('aria-label','Kembali ke atas');
 up.innerHTML=svg('<path d="M12 19V5M5 12l7-7 7 7"/>');
 d.body.appendChild(up);
 up.addEventListener('click',function(){scrollTo({top:0,behavior:rm?'auto':'smooth'})});
 addEventListener('scroll',function(){up.classList.toggle('on',scrollY>600)},{passive:true});
})();
