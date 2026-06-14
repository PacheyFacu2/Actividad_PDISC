// ── SCROLL REVEAL + SKILL BARS ──────────────────────────
var obs = new IntersectionObserver(function(entries) {
  entries.forEach(function(e) {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      e.target.querySelectorAll('.bfill').forEach(function(b) {
        setTimeout(function() { b.style.width = b.dataset.w + '%'; }, 250);
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(function(el) {
  obs.observe(el);
});

// ── FORMULARIO DE CONTACTO ───────────────────────────────
document.getElementById('send-btn').addEventListener('click', function(e) {
  e.preventDefault();

  var n  = document.getElementById('cf-name');
  var em = document.getElementById('cf-email');
  var m  = document.getElementById('cf-msg');

  // Reset borders
  [n, em, m].forEach(function(i) { i.style.borderColor = ''; });

  var ok = true;
  if (!n.value.trim())  { n.style.borderColor  = '#ff4d4d'; ok = false; }
  if (!em.value.trim()) { em.style.borderColor = '#ff4d4d'; ok = false; }
  if (!m.value.trim())  { m.style.borderColor  = '#ff4d4d'; ok = false; }

  if (ok) {
    document.getElementById('form-ok').style.display = 'block';
    n.value = '';
    em.value = '';
    m.value = '';
  }
});
