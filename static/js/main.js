const openButton = document.getElementById("openLetter");
const letterSection = document.getElementById("letterSection");
const surpriseSection = document.getElementById("surpriseSection");
const letterText = document.getElementById("letterText");



const message = `hawoOoo,

I want to tell you something, something simple but truly sincere from the bottom of my heart.

Terima kasih sudah menjadi bagian dari hari-hariku. Terima kasih untuk setiap cerita, tawa, dan hal-hal kecil yang mungkin terlihat sederhana bagi orang lain, tetapi punya arti tersendiri buat aku.

Aku mungkin nggak selalu bisa mengungkapkan semuanya lewat kata-kata, tetapi aku harap kamu tahu bahwa kehadiranmu adalah salah satu hal baik yang aku syukuri.

Aku nggak tahu bagaimana hari-hari kamu ke depannya. Namun, aku selalu berharap semoga langkahmu dipenuhi hal-hal baik, semoga apa yang sedang kamu perjuangkan menemukan jalannya, dan semoga kamu selalu punya alasan untuk tersenyum.

Jangan terlalu keras sama diri sendiri, ya. Kalau lelah, istirahat. Kalau sedih, nggak apa-apa untuk menangis. Kamu nggak harus selalu terlihat kuat setiap waktu.

And remember, you always have someone who wishes the best for you.

Kamu selalu punya tempat tersendiri di hati aku.

Teruslah tumbuh, teruslah bersinar, dan jangan pernah berhenti menjadi dirimu sendiri.

Selamat melegenda yaa! 🦋

With love,
Tania 💙`;


let typingTimer;
function typeMessage(text, index = 0) {
  if (index === 0) letterText.textContent = "";
  if (index < text.length) {
    letterText.textContent += text.charAt(index);
    typingTimer = setTimeout(() => typeMessage(text, index + 1), 27);
  }
}

openButton.addEventListener("click", () => {
  document.getElementById("hero").classList.add("hidden");
  letterSection.classList.remove("hidden");
  typeMessage(message);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("surpriseButton").addEventListener("click", () => {
  clearTimeout(typingTimer);
  letterSection.classList.add("hidden");
  surpriseSection.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  burstHearts();
});

document.getElementById("againButton").addEventListener("click", () => {
  surpriseSection.classList.add("hidden");
  letterSection.classList.add("hidden");
  document.getElementById("hero").classList.remove("hidden");
  letterText.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const heartContainer = document.getElementById("floating-hearts");
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > .5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 19}px`;
  heart.style.animationDuration = `${7 + Math.random() * 7}s`;
  heartContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 15000);
}
setInterval(makeHeart, 650);

function burstHearts() {
  for (let i = 0; i < 28; i++) {
    setTimeout(makeHeart, i * 65);
  }
}

// Tiny twinkling stars on the background canvas.
const canvas = document.getElementById("sparkles");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: 65 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.5 + .3,
    a: Math.random(),
    speed: Math.random() * .012 + .003
  }));
}
function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach(star => {
    star.a += star.speed;
    const opacity = .25 + (Math.sin(star.a) + 1) * .28;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 211, 225, ${opacity})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawStars();
