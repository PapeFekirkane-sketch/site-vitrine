function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const pg = document.getElementById('page-' + id);
  if (pg) { pg.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  const map = {
    'accueil': 'Accueil', 'apropos': 'À propos', 'elementaire': 'Élémentaire',
    'college': 'Collège', 'vie': 'Vie scolaire', 'galerie': 'Galerie',
    'frais': 'Frais', 'actualites': 'Actualités', 'contact': 'Contact'
  };
  document.querySelectorAll('.nav-btn').forEach(b => {
    if (b.textContent.trim() === map[id]) b.classList.add('active');
  });
}

function toggleMobile() {
  const m = document.getElementById('mobileMenu');
  m.classList.toggle('open');
}

document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobileMenu');
  const ham = document.querySelector('.hamburger');
  if (!menu.contains(e.target) && !ham.contains(e.target)) {
    menu.classList.remove('open');
  }
});