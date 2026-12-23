document.getElementById('theme').onclick = () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch (e) {}
};
const burger = document.getElementById('burger');
burger.onclick = () => {
  const open = document.getElementById('menu').classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
};
