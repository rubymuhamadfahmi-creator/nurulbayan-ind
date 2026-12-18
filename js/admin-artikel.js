/* Alat bantu penyusun artikel. Hanya MEMBUAT KODE di layar Anda — tidak mengubah website. */
(function(root){
/* ---- Teks dari PDF: item {s,x,y,w,h} per halaman → paragraf ---- */
function median(a){if(!a.length)return 0;var b=a.slice().sort(function(x,y){return x-y}),m=b.length>>1;return b.length%2?b[m]:(b[m-1]+b[m])/2}
function buildText(pages){
 var out=[];
 pages.forEach(function(items){
  items=items.filter(function(i){return i&&typeof i.s==='string'&&(i.s.length)});if(!items.length)return;
  var hs=items.map(function(i){return i.h||0}).filter(function(h){return h>0}),H=median(hs)||10,tol=Math.max(2,H*.45);
  items.sort(function(a,b){return b.y-a.y});
  var lines=[],cur=null;
  items.forEach(function(i){if(!cur||Math.abs(cur.y-i.y)>tol){cur={y:i.y,its:[]};lines.push(cur)}cur.its.push(i)});
  lines.forEach(function(L){L.its.sort(function(a,b){return a.x-b.x});var t='',p=null,mh=0,x0=1e9,x1=0;
   L.its.forEach(function(i){if(p){var gap=i.x-(p.x+(p.w||0));if(gap>(p.h||H)*.25&&!/\s$/.test(t)&&!/^\s/.test(i.s))t+=' '}t+=i.s;p=i;mh=Math.max(mh,i.h||0);x0=Math.min(x0,i.x);x1=Math.max(x1,i.x+(i.w||0))});
   L.text=t.replace(/\s+/g,' ').trim();L.h=mh||H;L.x0=x0;L.x1=x1;L.w=x1-x0});
  lines=lines.filter(function(L){return L.text});
  if(lines.length&&/^[-—–\s]*\d{1,4}[-—–\s]*$/.test(lines[0].text))lines.shift();
  if(lines.length&&/^[-—–\s]*\d{1,4}[-—–\s]*$/.test(lines[lines.length-1].text))lines.pop();
  if(!lines.length)return;
  var gaps=[];for(var k=1;k<lines.length;k++)gaps.push(lines[k-1].y-lines[k].y);
  var LH=median(gaps.filter(function(g){return g>0}))||H*1.3,maxW=Math.max.apply(null,lines.map(function(L){return L.w}))||1,paras=[],para=[];
  function flush(){if(para.length){paras.push(para.join(' '));para=[]}}
  lines.forEach(function(L,n){
   var big=L.h>H*1.25&&L.text.length<90&&!/[.!?؟:,;]$/.test(L.text);
   if(big){flush();paras.push('## '+L.text);return}
   if(n>0){var g=lines[n-1].y-L.y,pv=lines[n-1];
    if(g>LH*1.45)flush();
    else if(pv.w<maxW*.62&&/[.!?؟:”"')]$/.test(pv.text))flush()}
   para.push(L.text)});
  flush();
  if(out.length&&paras.length){var last=out[out.length-1];
   if(!/^##/.test(last)&&!/[.!?؟:;”"')]$/.test(last)&&/^[a-z]/.test(paras[0])){out[out.length-1]=last+' '+paras.shift()}}
  paras.forEach(function(p){out.push(p)})});
 return out.join('\n\n')}

function esc(s){return String(s).replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${')}
function buildEntry(o){
 var L=[' {','  id:'+JSON.stringify(o.id)+',','  judul:'+JSON.stringify(o.judul)+','];
 if(o.tanggal)L.push('  tanggal:'+JSON.stringify(o.tanggal)+',');
 if(o.penulis)L.push('  penulis:'+JSON.stringify(o.penulis)+',');
 if(o.kategori)L.push('  kategori:'+JSON.stringify(o.kategori)+',');
 if(o.ringkasan)L.push('  ringkasan:'+JSON.stringify(o.ringkasan)+',');
 if(o.gambar)L.push('  gambar:'+JSON.stringify(o.gambar)+',');
 if(o.pdf)L.push('  pdf:'+JSON.stringify(o.pdf)+',');
 if(o.isi)L.push('  isi:`'+esc(o.isi.replace(/\r/g,'').trim())+'`');
 else if(L.length)L[L.length-1]=L[L.length-1].replace(/,$/,'');
 L.push(' },','');return L.join('\n')}
var API={buildText:buildText,buildEntry:buildEntry};
if(typeof module!=='undefined'&&module.exports)module.exports=API;
root.NBI_ADMIN=API;
if(typeof document==='undefined'||!document.getElementById('f-judul'))return;

/* ---- antarmuka ---- */
var d=document,$=function(id){return d.getElementById(id)},pdfFile=null,idTouched=false,PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
$('f-tgl').value=new Date().toISOString().slice(0,10);
$('f-judul').addEventListener('input',function(){if(!idTouched)$('f-id').value=NBI_ART.slug($('f-judul').value)});
$('f-id').addEventListener('input',function(){idTouched=true;this.value=NBI_ART.slug(this.value)});
function status(t,err){var s=$('pdf-status');s.textContent=t;s.style.color=err?'#dc1c1c':'var(--mut)'}
function loadPdfJs(){return new Promise(function(res,rej){if(root.pdfjsLib)return res(root.pdfjsLib);var s=d.createElement('script');s.src=PDFJS+'pdf.min.js';s.onload=function(){root.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';res(root.pdfjsLib)};s.onerror=function(){rej(new Error('Gagal memuat pembaca PDF. Pastikan perangkat terhubung ke internet.'))};d.head.appendChild(s)})}
async function extract(file){
 var lib=await loadPdfJs(),buf=await file.arrayBuffer(),pdf=await lib.getDocument({data:buf}).promise,pages=[];
 for(var p=1;p<=pdf.numPages;p++){status('Membaca halaman '+p+' dari '+pdf.numPages+'…');var pg=await pdf.getPage(p),tc=await pg.getTextContent();
  pages.push(tc.items.map(function(i){return{s:i.str,x:i.transform[4],y:i.transform[5],w:i.width,h:i.height||Math.abs(i.transform[3])}}))}
 return buildText(pages)}
$('f-pdf').addEventListener('change',async function(){
 pdfFile=this.files&&this.files[0]||null;$('pdf-opts').hidden=!pdfFile;if(!pdfFile)return;
 if(!$('f-judul').value){$('f-judul').value=pdfFile.name.replace(/\.pdf$/i,'').replace(/[_-]+/g,' ');$('f-judul').dispatchEvent(new Event('input'))}
 status('Membaca PDF…');
 try{var t=await extract(pdfFile);
  if(t&&t.replace(/\s/g,'').length>80){$('f-isi').value=t;status('Selesai: teks berhasil diambil. Periksa dan rapikan di kolom isi di bawah.')}
  else{status('PDF ini tampaknya berupa gambar/hasil pindai, jadi teksnya tidak bisa diambil. Pilih “Tampilkan PDF saja”.',true);$('f-pdfonly').checked=true}
 }catch(e){status(e.message||'Gagal membaca PDF.',true)}});
$('btn-prev').addEventListener('click',function(){var b=$('prev');b.hidden=false;NBI_ART.renderBody($('prev-body'),$('f-isi').value);b.scrollIntoView({behavior:'smooth',block:'start'})});
$('btn-make').addEventListener('click',function(){
 var judul=$('f-judul').value.trim(),isi=$('f-isi').value.trim(),pdfOnly=pdfFile&&$('f-pdfonly').checked,withPdf=pdfFile&&$('f-keep').checked;
 var err=$('err');err.hidden=true;
 if(!judul){err.textContent='Judul wajib diisi.';err.hidden=false;return}
 if(!isi&&!pdfOnly){err.textContent='Isi artikel masih kosong. Tulis teks atau unggah PDF.';err.hidden=false;return}
 var id=NBI_ART.slug($('f-id').value||judul),fname=id+'.pdf';
 var code=buildEntry({id:id,judul:judul,tanggal:$('f-tgl').value,penulis:$('f-penulis').value.trim(),kategori:$('f-kat').value.trim(),ringkasan:$('f-ring').value.trim(),gambar:$('f-img').value.trim(),pdf:(withPdf||pdfOnly)?'artikel-pdf/'+fname:'',isi:pdfOnly?'':isi});
 $('out').value=code;$('res').hidden=false;
 var dl=$('dl-pdf');dl.hidden=!(withPdf||pdfOnly);if(pdfFile){dl.textContent='Unduh PDF dengan nama '+fname;dl.onclick=function(){var a=d.createElement('a');a.href=URL.createObjectURL(pdfFile);a.download=fname;d.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}}
 $('st-pdf').hidden=!(withPdf||pdfOnly);$('st-fname').textContent=fname;
 $('res').scrollIntoView({behavior:'smooth',block:'start'})});
$('btn-copy').addEventListener('click',function(){var o=$('out'),b=this;o.select();var ok=function(){b.textContent='Tersalin ✓';setTimeout(function(){b.textContent='Salin kode'},1800)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(o.value).then(ok,function(){d.execCommand('copy');ok()});else{d.execCommand('copy');ok()}});
})(typeof window!=='undefined'?window:globalThis);
