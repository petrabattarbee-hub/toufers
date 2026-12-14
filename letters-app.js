// Builds the envelopes from letters.js and runs the opening animation.
// You shouldn't need to edit this file to change letters or photos.

const grid = document.getElementById("letterGrid");

letters.forEach((letter, index) => {
  const card = document.createElement("button");
  card.className = "envelope-card";
  card.type = "button";
  card.innerHTML = `
    <div class="envelope">
      <div class="envelope-stamp">♡</div>
      <div class="envelope-to">To Sophia,</div>
      <div class="envelope-name"></div>
    </div>
    <div class="card-hint">Open your letter ✧</div>
  `;
  card.querySelector(".envelope-name").textContent = `From ${letter.name}`;
  card.addEventListener("click", () => openLetter(index));
  grid.appendChild(card);
});

const overlay = document.getElementById("overlay");
const stage = document.getElementById("animationStage");
const flap = document.getElementById("flap");
const paper = document.getElementById("paperSlip");
const spread = document.getElementById("openSpread");
const photo = document.getElementById("letterPhoto");
const placeholder = document.getElementById("photoPlaceholder");

photo.addEventListener("error", () => showPhoto(false));
photo.addEventListener("load", () => showPhoto(true));

function showPhoto(hasPhoto) {
  photo.hidden = !hasPhoto;
  placeholder.hidden = hasPhoto;
}

let animationTimers = [];

function openLetter(index) {
  animationTimers.forEach(clearTimeout);
  animationTimers = [];

  const letter = letters[index];

  if (letter.photo) {
    photo.src = letter.photo;
  } else {
    photo.removeAttribute("src");
    showPhoto(false);
  }
  photo.style.objectPosition = letter.photoPosition || "center";
  document.getElementById("letterTitle").textContent = `From ${letter.name}`;
  document.getElementById("letterMessage").textContent = letter.message;
  document.getElementById("letterSignature").textContent = letter.signature;
  document.getElementById("photoCaption").textContent = letter.caption || "A little memory ♡";

  flap.classList.remove("open");
  paper.classList.remove("out");
  stage.classList.remove("fade");
  spread.classList.remove("visible");

  overlay.classList.add("active");
  document.body.style.overflow = "hidden";

  animationTimers.push(setTimeout(() => flap.classList.add("open"), 450));
  animationTimers.push(setTimeout(() => paper.classList.add("out"), 950));
  animationTimers.push(setTimeout(() => stage.classList.add("fade"), 1550));
  animationTimers.push(setTimeout(() => spread.classList.add("visible"), 1900));
}

function closeLetter() {
  animationTimers.forEach(clearTimeout);
  animationTimers = [];
  overlay.classList.remove("active");
  spread.classList.remove("visible");
  stage.classList.remove("fade");
  document.body.style.overflow = "";
}

overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeLetter();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLetter();
});
