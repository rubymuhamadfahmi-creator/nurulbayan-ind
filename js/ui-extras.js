/* =====================================================================
   UI TAMBAHAN — bilah info atas, navigasi bawah HP, tombol kembali ke atas,
   submenu "Tentang" di header, dan perbaikan menu Fawaid.
   Tidak mengubah data/konten; aman dihapus.
   ===================================================================== */
(function(){
 var d=document;
 if(!d.getElementById('nav')||d.querySelector('.topbar'))return;
 var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function svg(p){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
 var WA='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

 /* 0. Perbaikan menu: pastikan urutan & Fawaid konsisten */
 var menu=d.getElementById('menu');
 if(menu){
  /* Hapus atribut hidden pada Fawaid agar tidak bergantung JS artikel */
  var fw=menu.querySelector('a[data-art]');
  if(fw){fw.hidden=false;fw.removeAttribute('hidden')}
  /* Tambahkan aria-current untuk halaman aktif jika belum */
  var page=d.body.getAttribute('data-page')||'';
  menu.querySelectorAll('a').forEach(function(a){
   var h=a.getAttribute('href')||'';
   if(page==='akademi'&&h==='/#unit')a.setAttribute('aria-current','page');
   if(page==='dauroh'&&h==='/#unit')a.setAttribute('aria-current','page');
   if(page==='maktabah'&&h==='/#unit')a.setAttribute('aria-current','page');
   if(page==='wakaf'&&h==='/#unit')a.setAttribute('aria-current','page');
   if(page==='artikel'&&h==='fawaid')a.setAttribute('aria-current','page');
  });
 }

 /* 0b. Submenu dropdown "Tentang" (ala Minhajul Haq) */
 (function(){
  if(!menu)return;
  var about=null;
  menu.querySelectorAll('a').forEach(function(a){
   var h=a.getAttribute('href')||'';
   if(h==='/#tentang'||h==='#tentang')about=a;
  });
  if(!about||about.parentNode.querySelector('.submenu'))return;
  var wrap=d.createElement('div');wrap.className='menu-item has-sub';
  about.parentNode.insertBefore(wrap,about);
  wrap.appendChild(about);
  about.setAttribute('aria-haspopup','true');
  about.setAttribute('aria-expanded','false');
  about.classList.add('sub-toggle');
  var sub=d.createElement('div');sub.className='submenu';sub.setAttribute('role','menu');
  var items=[
   ['About Us','/#tentang'],
   ['Profil Pesantren','/#profil'],
   ['Visi & Misi','/#visi'],
   ['Jaminan Mutu','/akademi#mengapa'],
   ['Kontak','/#kontak']
  ];
  items.forEach(function(it){
   var a=d.createElement('a');a.href=it[1];a.textContent=it[0];a.setAttribute('role','menuitem');
   sub.appendChild(a);
  });
  wrap.appendChild(sub);
  about.addEventListener('click',function(e){
   if(window.matchMedia('(max-width:980px)').matches){
    e.preventDefault();
    var open=wrap.classList.toggle('open');
    about.setAttribute('aria-expanded',String(open));
   }
  });
  d.addEventListener('click',function(e){
   if(!wrap.contains(e.target)){wrap.classList.remove('open');about.setAttribute('aria-expanded','false')}
  });
 })();

 /* 1. Bilah info atas (disembunyikan di tema baru, tetap dibuat untuk kompatibilitas) */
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
 var UNIT_PAGES=['akademi','dauroh','maktabah'];
 var items=[
  ['/','Beranda',svg('<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'),page==='home',''],
  ['/#unit','Program',svg('<path d="M4 6a2 2 0 0 1 2-2h5v15H6a2 2 0 0 0-2 2z"/><path d="M20 6a2 2 0 0 0-2-2h-5v15h5a2 2 0 0 1 2 2z"/>'),UNIT_PAGES.indexOf(page)>-1,''],
  ['wakaf','Wakaf',svg('<path d="M20.8 6.6a5 5 0 0 0-7.1 0L12 8.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 22l8.8-8.3a5 5 0 0 0 0-7.1z"/>'),page==='wakaf',''],
  ['https://wa.me/6281902422444','Chat',WA,false,'bnav-chat']
 ];
 var bn=d.createElement('nav');bn.className='bnav';bn.setAttribute('aria-label','Navigasi cepat');
 bn.innerHTML=items.map(function(i){
  var ext=/^https?:/.test(i[0]);
  return '<a href="'+i[0]+'" class="'+(i[4]||'')+'"'+(i[3]?' aria-current="page"':'')+(ext?' target="_blank" rel="noopener" title="Chat WhatsApp"':'')+'>'+i[2]+'<span>'+i[1]+'</span></a>';
 }).join('');
 d.body.appendChild(bn);

 /* 3. Kembali ke atas */
 var up=d.createElement('button');up.type='button';up.className='totop';up.setAttribute('aria-label','Kembali ke atas');
 up.innerHTML=svg('<path d="M12 19V5M5 12l7-7 7 7"/>');
 d.body.appendChild(up);
 up.addEventListener('click',function(){scrollTo({top:0,behavior:rm?'auto':'smooth'})});
 addEventListener('scroll',function(){up.classList.toggle('on',scrollY>600)},{passive:true});
})();
