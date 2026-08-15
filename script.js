const navToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
navToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.site-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false');
}));
const modal = document.querySelector('#project-modal');
const title = document.querySelector('#modal-title');
document.querySelectorAll('.project-link').forEach(button => button.addEventListener('click', () => {
  title.textContent = button.dataset.project;
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  modal.querySelector('.modal-close').focus();
}));
document.querySelectorAll('.modal-close').forEach(button => button.addEventListener('click', () => {
  modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
}));
modal.addEventListener('click', event => {
  if (event.target === modal) {
    event.currentTarget.classList.remove('open');
    event.currentTarget.setAttribute('aria-hidden', 'true');
  }
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); } });
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.querySelector('#year').textContent = new Date().getFullYear();
