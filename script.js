const screens = document.querySelectorAll('.screen');

function showScreen(id) {
  screens.forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

document.getElementById('enter-btn').addEventListener('click', () => {
  showScreen('home');
});

document.querySelectorAll('[data-target]').forEach(btn => {
  btn.addEventListener('click', () => {
    showScreen(btn.dataset.target);
  });
});

document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    showScreen('home');
  });
});

/* swipe */
let startX = 0;
let index = 0;
const inner = document.getElementById('carousel-inner');

document.getElementById('carousel').addEventListener('touchstart', e => {
  startX = e.touches[0].clientX;
});

document.getElementById('carousel').addEventListener('touchend', e => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) index++;
  if (endX - startX > 50) index--;

  if (index < 0) index = inner.children.length - 1;
  if (index >= inner.children.length) index = 0;

  inner.style.transform = `translateX(-${index * 100}%)`;
});

/* surpresa */
document.getElementById('surprise-btn').addEventListener('click', () => {
  document.getElementById('surprise-area').innerHTML = `
    🦇 Parabéns Isaías<br>
    <img src="./imgs/batman1.jfif" width="100">
    <img src="./imgs/batman2.jfif" width="100">
  `;
});

/* easter */
document.getElementById('easter-btn').addEventListener('click', () => {
  let img = document.createElement('img');
  img.src = "./imgs/batman3.jfif";
  img.className = "easter";

  document.body.appendChild(img);

  setTimeout(() => img.classList.add('active'), 10);
  setTimeout(() => img.remove(), 4000);
});