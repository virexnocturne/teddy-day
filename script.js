const mainBtn = document.getElementById("mainBtn");
const catGallery = document.getElementById("catGallery");
const meTeddy = document.getElementById("meTeddy");
const nextBtn = document.getElementById("nextBtn");


// Fade helpers
function fadeIn(el) {
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("fade"), 10);
  setTimeout(() => el.classList.remove("fade"), 700);
}
function fadeOut(el) {
  el.classList.add("fade");
  setTimeout(() => el.classList.add("hidden"), 700);
}

mainBtn.addEventListener("click", () => {
  fadeOut(document.querySelector(".hero"));
  setTimeout(() => {
    fadeIn(catGallery);
    meTeddy.classList.add("hidden");
    spawnHearts();
    confettiBurst();
  }, 700);
});

nextBtn.addEventListener("click", () => {
  fadeOut(catGallery);
  setTimeout(() => {
    fadeIn(meTeddy);
    spawnHearts();
    confettiBurst();
  }, 700);
});

function spawnHearts() {
  const container = document.querySelector(".hearts");

  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("span");
    heart.innerHTML = "🤍";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 4 + Math.random() * 4 + "s";
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
  }
}


// Music toggle
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");
let musicPlaying = false;

musicToggle.addEventListener("click", () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicToggle.classList.remove("active");
  } else {
    bgMusic.play();
    musicToggle.classList.add("active");
  }
  musicPlaying = !musicPlaying;
});

// Confetti effect
function confettiBurst() {
  const confetti = document.getElementById("confetti");
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("span");
    c.className = "confetti-piece";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = randomConfettiColor();
    c.style.animationDuration = 1.5 + Math.random() * 1.5 + "s";
    c.style.opacity = 0.7 + Math.random() * 0.3;
    c.style.width = c.style.height = 6 + Math.random() * 8 + "px";
    confetti.appendChild(c);
    setTimeout(() => c.remove(), 2200);
  }
}
function randomConfettiColor() {
  const colors = ["#e75480", "#ffb6c1", "#fff6fa", "#f7cac9", "#a0526d", "#fff"];
  return colors[Math.floor(Math.random() * colors.length)];
}
