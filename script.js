const slides = ['overview','logica','procesos','desarrollo','fisica','escenarios'];
const btnMap = {
  logica:'btn-logica', procesos:'btn-procesos', desarrollo:'btn-desarrollo',
  fisica:'btn-fisica', escenarios:'btn-escenarios'
};

function showSlide(id) {
  slides.forEach(s => {
    const el = document.getElementById('slide-' + s);
    if (el) el.classList.remove('active');
  });
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const target = document.getElementById('slide-' + id);
  if (target) target.classList.add('active');
  const btn = document.getElementById('btn-' + id);
  if (btn) btn.classList.add('active');
  document.querySelector('.slides').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Show logica by default
showSlide('logica');
