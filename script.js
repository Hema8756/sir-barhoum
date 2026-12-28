// © 2026 ꜱɪʀ ʙᴀʀʜᴏᴏᴍ — ⌁ 𝐅𝐋𝐀𝐒𝐓 𝐓𝐄𝐀𝐌 ⌁
// توهج ذهبي يتبع المؤشر على كروت الروابط.
(function(){
  document.querySelectorAll('.link').forEach(el=>{
    el.addEventListener('pointermove', e=>{
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
      el.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
    });
  });
})();
