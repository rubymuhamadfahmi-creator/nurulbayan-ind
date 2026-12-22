/* Mengubah form [data-wa] menjadi pesan WhatsApp saat dikirim. */
(function(){
  var d = document;
  d.querySelectorAll('form[data-wa]').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var wa = form.getAttribute('data-wa') || '6281902422444';
      var title = form.getAttribute('data-title') || 'Pengajuan';
      var lines = [title];
      form.querySelectorAll('input,select,textarea').forEach(function(el){
        if(!el.name) return;
        var label = el.closest('label');
        var name = label ? label.childNodes[0].textContent.trim() : el.name;
        var val = (el.value || '').trim();
        if(val) lines.push(name + ': ' + val);
      });
      var text = encodeURIComponent(lines.join('\n'));
      window.open('https://wa.me/' + wa + '?text=' + text, '_blank', 'noopener');
    });
  });
})();
