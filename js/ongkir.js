/* Estimasi kasar ongkos kirim dari Karawang, untuk beberapa ekspedisi.
   Tarif reguler per 1 kg pertama (Rp); tambahan per kg setelahnya ±60% tarif dasar. */
(function(){
  var box = document.getElementById('ship-box');
  if(!box) return;

  /* Zona: tarif dasar (1 kg) per ekspedisi */
  var ZONA = {
    'Karawang':  {jne:8000,  jnt:8000,  sicepat:7000,  anteraja:7000,  pos:7000,  tiki:8000,  ninja:7000},
    'Bekasi':    {jne:9000,  jnt:9000,  sicepat:8000,  anteraja:8000,  pos:8000,  tiki:9000,  ninja:8000},
    'Jakarta':   {jne:10000, jnt:10000, sicepat:9000,  anteraja:9000,  pos:9000,  tiki:10000, ninja:9000},
    'Bogor':     {jne:11000, jnt:11000, sicepat:10000, anteraja:10000, pos:10000, tiki:11000, ninja:10000},
    'Tangerang': {jne:11000, jnt:11000, sicepat:10000, anteraja:10000, pos:10000, tiki:11000, ninja:10000},
    'Bandung':   {jne:12000, jnt:12000, sicepat:11000, anteraja:11000, pos:11000, tiki:12000, ninja:11000},
    'Semarang':  {jne:17000, jnt:17000, sicepat:15000, anteraja:15000, pos:16000, tiki:17000, ninja:15000},
    'Yogyakarta':{jne:19000, jnt:19000, sicepat:17000, anteraja:17000, pos:18000, tiki:19000, ninja:17000},
    'Surabaya':  {jne:21000, jnt:21000, sicepat:19000, anteraja:19000, pos:20000, tiki:21000, ninja:19000},
    'Medan':     {jne:35000, jnt:35000, sicepat:32000, anteraja:32000, pos:34000, tiki:35000, ninja:32000},
    'Makassar':  {jne:40000, jnt:40000, sicepat:36000, anteraja:36000, pos:38000, tiki:40000, ninja:36000},
    'luar':      {jne:32000, jnt:32000, sicepat:29000, anteraja:29000, pos:30000, tiki:32000, ninja:29000}
  };
  var NAMA = {
    jne:'JNE', jnt:'J&T Express', sicepat:'SiCepat', anteraja:'AnterAja',
    pos:'POS Indonesia', tiki:'TIKI', ninja:'Ninja Xpress'
  };
  var BERAT_PER_BUKU = 0.25; /* kg */

  var city   = document.getElementById('ship-city');
  var qty    = document.getElementById('ship-qty');
  var courier= document.getElementById('ship-courier');
  var res    = document.getElementById('ship-res');
  var wa     = document.getElementById('ship-wa');

  function rp(n){ return 'Rp ' + Number(n).toLocaleString('id-ID'); }
  function biaya(base, berat){
    var kg = Math.ceil(Math.max(0.25, berat));
    return kg <= 1 ? base : base + (kg-1) * Math.round(base*0.6);
  }

  function hitung(){
    var c = city.value;
    var q = Math.max(1, parseInt(qty.value||'1',10) || 1);
    var k = courier ? courier.value : 'jne';
    var zona = ZONA[c] || ZONA['luar'];
    var berat = Math.max(0.25, q * BERAT_PER_BUKU);
    var label = city.options[city.selectedIndex].text;
    var nama  = NAMA[k] || k.toUpperCase();

    /* semua ekspedisi untuk kota ini */
    var rows = Object.keys(zona).map(function(key){
      var b = biaya(zona[key], berat);
      return {key:key, nama:NAMA[key]||key, biaya:b, aktif:key===k};
    });
    var terpilih = rows.filter(function(r){return r.aktif})[0] || rows[0];
    var termurah = rows.reduce(function(a,b){return b.biaya<a.biaya?b:a}, rows[0]);

    res.innerHTML =
      'Tujuan: <b>'+label+'</b> · Jumlah: <b>'+q+' buku</b> · Berat ± <b>'+berat.toFixed(2)+' kg</b>'+
      '<span class="est">'+nama+' · '+rp(terpilih.biaya)+'</span>'+
      '<div style="margin-top:6px">'+
        rows.map(function(r){
          return (r.aktif?'<b>':'') + r.nama + ' ' + rp(r.biaya) + (r.aktif?'</b>':'');
        }).join(' · ')+
      '</div>'+
      '<small>Termurah: '+termurah.nama+' '+rp(termurah.biaya)+'. Estimasi kasar; ongkir final mengikuti alamat & ekspedisi.</small>';

    var msg = 'Assalamualaikum, saya ingin memesan buku Nurul Bayan.\n' +
              'Tujuan: ' + label + '\n' +
              'Jumlah: ' + q + ' buku\n' +
              'Ekspedisi: ' + nama + '\n' +
              'Estimasi ongkir: ' + rp(terpilih.biaya) + '\n' +
              'Mohon info stok, total, dan rekening.';
    wa.href = 'https://wa.me/6285773353757?text=' + encodeURIComponent(msg);
  }

  city.addEventListener('change', hitung);
  qty.addEventListener('input', hitung);
  if(courier) courier.addEventListener('change', hitung);
  hitung();
})();
