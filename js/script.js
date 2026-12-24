// Day / Night mode (remembers your choice)
document.getElementById('theme').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch (e) {}
});

// Water ripple on landing and on every click
function ripple(x, y) {
  const r = document.createElement('span');
  r.className = 'ripple';
  r.style.left = x + 'px';
  r.style.top = y + 'px';
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 1000);
}
[0, 250, 500].forEach(t => setTimeout(() => ripple(innerWidth / 2, innerHeight / 3), t));
document.addEventListener('pointerdown', e => ripple(e.clientX, e.clientY));

// Hamburger menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

const certificates = [
  { file: 'certificates/cert1.png', title: 'Certificate 1' },
  { file: 'certificates/cert2.png', title: 'Certificate 2' },
  { file: 'certificates/cert3.png', title: 'Certificate 3' },
];
const viewer = document.getElementById('viewer');
function addCard(c) {
  const card = document.createElement('button');
  const img = new Image();
  img.alt = c.title;
  img.onerror = () => { img.onerror = null; img.src = 'assets/certificates/placeholder.svg'; };
  img.src = 'assets/' + c.file;
  card.append(img, c.title);
  card.onclick = () => {
    viewer.querySelector('img').src = img.src;
    viewer.querySelector('p').textContent = c.title;
    viewer.showModal();
  };
  document.getElementById('certs').appendChild(card);
  return card;
}
certificates.forEach(addCard);
viewer.querySelector('button').onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };

// Twinkling square stars: Get in Touch + top of home
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function starField(id, depth) {
  const canvas = document.getElementById(id);
  const ctx = canvas.getContext('2d');

  function draw(time) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = getComputedStyle(document.body).color;

    for (let x = 6; x < w - 6; x += 8) {
      for (let y = 6; y < h * depth; y += 8) {
        const n = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
        const glow = Math.max(0, Math.sin(time / 500 * (0.5 + n) + n * 30));
        const fade = 1 - y / (h * depth);
        ctx.globalAlpha = (0.08 + glow * 0.45) * fade;
        ctx.fillRect(x, y, 3, 3);
      }
    }
    if (!still) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
starField('stars', 0.65);
starField('heroStars', 1);
// Typing and backspace effect for name
const fullName = 'Kuresh Timalsina';
const nameBox = document.getElementById('name');
let count = 0;
let deleting = false;

function typeName() {
  count += deleting ? -1 : 1;
  nameBox.textContent = fullName.slice(0, count);

  let delay = deleting ? 70 : 130;      // backspace / typing speed
  if (count === fullName.length) {      // full name typed
    deleting = true;
    delay = 1800;
  } else if (count === 0) {             // everything removed
    deleting = false;
    delay = 500;
  }
  setTimeout(typeName, delay);
}
typeName();
// Get in Touch: scroll garda mathi uthne
const contact = document.getElementById('contact');
contact.classList.add('reveal');
new IntersectionObserver(([e]) => {
  if (e.intersectionRatio >= 0.15) contact.classList.add('show');
  else if (!e.isIntersecting) contact.classList.remove('show');
}, { threshold: [0, 0.15] }).observe(contact);
