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
const frame = document.getElementById("photoFrame");
const photo = document.getElementById("letterPhoto");
const film = document.getElementById("photoFilm");
const placeholder = document.getElementById("photoPlaceholder");
const caption = document.getElementById("photoCaption");
const flash = document.getElementById("cameraFlash");
const closeButton = overlay.querySelector(".close");

// How long a photo takes to develop if nobody wiggles it, in milliseconds.
const DEVELOP_TIME = 3400;
// How far (in pixels) you would have to wiggle to develop it all by hand.
const WIGGLE_DISTANCE = 5000;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const alreadyDeveloped = new Set();
let openIndex = null;

// Goes up whenever a letter is opened, skipped or closed, so that an
// animation still in progress knows it should stop.
let currentRun = 0;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function showPhoto(hasPhoto) {
  photo.hidden = !hasPhoto;
  placeholder.hidden = hasPhoto;
}

// Resolves to true once the picture is ready to show, false if there isn't one.
async function loadPhoto(letter) {
  showPhoto(false);
  if (!letter.photo) {
    photo.removeAttribute("src");
    return false;
  }
  const index = openIndex;
  photo.src = letter.photo;
  const loaded = await photo.decode().then(() => true, () => false);
  if (index === openIndex) showPhoto(loaded);
  return loaded;
}

/* DEVELOPING: 0 is a blank Polaroid, 1 is the finished photo */

function setDeveloped(amount) {
  if (amount >= 1) {
    photo.style.filter = "";
    film.style.opacity = 0;
    return;
  }
  // Shapes come through first, colour and sharpness follow.
  const shapes = clamp(amount / 0.75, 0, 1);
  const colour = clamp((amount - 0.3) / 0.7, 0, 1);
  photo.style.filter =
    `blur(${(1 - amount) ** 1.5 * 9}px) sepia(${(1 - colour) * 0.65}) ` +
    `saturate(${0.15 + colour * 0.85}) contrast(${0.55 + amount * 0.45}) ` +
    `brightness(${1.35 - amount * 0.35})`;
  film.style.opacity = 1 - shapes ** 1.4;
}

let wiggle = 0;
let tiltTarget = 0;
let lastPointer = null;
let dragged = 0;

overlay.addEventListener("pointerdown", (event) => {
  lastPointer = { x: event.clientX, y: event.clientY };
  dragged = 0;
});

overlay.addEventListener("pointermove", (event) => {
  if (!overlay.classList.contains("revealing")) return;
  if (lastPointer) {
    const dx = event.clientX - lastPointer.x;
    const distance = Math.hypot(dx, event.clientY - lastPointer.y);
    wiggle += distance;
    dragged += distance;
    tiltTarget = clamp(tiltTarget + dx * 0.25, -14, 14);
  }
  lastPointer = { x: event.clientX, y: event.clientY };
});

function develop(run) {
  return new Promise((resolve) => {
    let amount = 0;
    let tilt = 0;
    let last = performance.now();
    wiggle = 0;
    tiltTarget = 0;

    function step(now) {
      if (run !== currentRun) return resolve();
      const elapsed = clamp(now - last, 0, 50);
      last = now;
      amount += elapsed / DEVELOP_TIME + wiggle / WIGGLE_DISTANCE;
      wiggle = 0;
      tilt += (tiltTarget - tilt) * 0.25;
      tiltTarget *= 0.9;
      frame.style.setProperty("--tilt", `${tilt}deg`);
      setDeveloped(amount);
      if (amount < 1) return requestAnimationFrame(step);
      frame.style.setProperty("--tilt", "0deg");
      resolve();
    }
    requestAnimationFrame(step);
  });
}

/* THE REVEAL */

function placePolaroid() {
  // Work out how to move the photo from its spot in the letter to mid-screen.
  frame.style.transform = "none";
  const box = frame.getBoundingClientRect();
  frame.style.transform = "";
  const zoom = Math.min(1.1, (window.innerHeight - 130) / box.height, (window.innerWidth - 40) / box.width);
  const dx = window.innerWidth / 2 - (box.left + box.width / 2);
  const dy = window.innerHeight / 2 - 12 - (box.top + box.height / 2);
  frame.style.setProperty("--dx", `${dx}px`);
  frame.style.setProperty("--dy", `${dy}px`);
  frame.style.setProperty("--zoom", zoom);
  frame.style.setProperty("--tilt", "0deg");
  paper.style.height = `${paper.offsetWidth * box.height / box.width}px`;
  return { dx, dy, zoom, width: box.width };
}

function ejectPolaroid({ dx, dy, zoom, width }) {
  // Start exactly where the little Polaroid in the envelope is.
  const slip = paper.getBoundingClientRect();
  const x = slip.left + slip.width / 2 - window.innerWidth / 2 + dx;
  const y = slip.top + slip.height / 2 - (window.innerHeight / 2 - 12) + dy;
  const small = paper.offsetWidth / width;
  const pose = (px, py, turn, scale) => `translate(${px}px, ${py}px) rotate(${turn}deg) scale(${scale})`;
  const up = Math.min(150, window.innerHeight * 0.18);

  paper.classList.add("gone");
  frame.classList.remove("waiting");
  return frame.animate([
    { transform: pose(x, y, 0, small), easing: "cubic-bezier(.2,.7,.4,1)" },
    { transform: pose(dx, dy - up, 220, (small + zoom) / 2), offset: 0.45, easing: "cubic-bezier(.5,0,.8,.6)" },
    { transform: pose(dx, dy, 362, zoom * 1.06), offset: 0.75, easing: "ease-out" },
    { transform: pose(dx, dy - 16, 355, zoom), offset: 0.88, easing: "ease-in" },
    { transform: pose(dx, dy, 358, zoom) }
  ], { duration: 1050 }).finished.catch(() => {});
}

function celebrate() {
  flash.animate([{ opacity: 0 }, { opacity: 0.85, offset: 0.15 }, { opacity: 0 }], { duration: 550, easing: "ease-out" });

  const box = frame.getBoundingClientRect();
  const shapes = ["♡", "♥", "✧", "✦"];
  const colours = ["#FFFBD3", "#F7C6D4", "#A9C6D8", "#FFFFFF", "#F6D77A"];
  for (let i = 0; i < 32; i++) {
    const bit = document.createElement("span");
    bit.className = "sparkle";
    bit.textContent = shapes[i % shapes.length];
    bit.style.color = colours[i % colours.length];
    bit.style.fontSize = `${18 + Math.random() * 24}px`;
    bit.style.left = `${box.left + box.width / 2}px`;
    bit.style.top = `${box.top + box.height / 2}px`;
    overlay.appendChild(bit);

    const angle = (i / 32) * Math.PI * 2 + Math.random() * 0.3;
    const reach = 0.65 + Math.random() * 0.55;
    const x = Math.cos(angle) * box.width * reach;
    const y = Math.sin(angle) * box.height * reach;
    const turn = Math.random() * 360 - 180;
    bit.animate([
      { transform: "translate(-50%, -50%) scale(.3)", opacity: 1 },
      { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1) rotate(${turn}deg)`, opacity: 1, offset: 0.55, easing: "ease-in" },
      { transform: `translate(calc(-50% + ${x * 1.1}px), calc(-50% + ${y + 90}px)) scale(.7) rotate(${turn * 1.4}deg)`, opacity: 0 }
    ], { duration: 1300 + Math.random() * 500, easing: "cubic-bezier(.1,.8,.3,1)", fill: "forwards" })
      .finished.then(() => bit.remove(), () => bit.remove());
  }
}

// Puts everything back to "photo developed, letter showing".
function finishReveal() {
  alreadyDeveloped.add(openIndex);
  frame.getAnimations().forEach((animation) => {
    if (!(animation instanceof CSSTransition)) animation.cancel();
  });
  setDeveloped(1);
  frame.classList.remove("waiting");
  caption.classList.remove("unwritten");
  stage.classList.remove("shake");
  stage.classList.add("fade");
  spread.classList.add("visible");
  overlay.classList.remove("revealing");
}

async function openLetter(index) {
  const run = ++currentRun;
  const letter = letters[index];
  openIndex = index;

  photo.style.objectPosition = letter.photoPosition || "center";
  document.getElementById("letterTitle").textContent = `From ${letter.name}`;
  document.getElementById("letterMessage").textContent = letter.message;
  document.getElementById("letterSignature").textContent = letter.signature;
  caption.textContent = letter.caption || "A little memory ♡";

  flap.classList.remove("open");
  paper.classList.remove("out", "gone");
  stage.classList.remove("fade", "shake");
  spread.classList.remove("visible", "unfold", "long");
  overlay.classList.add("active");
  overlay.scrollTop = 0;
  document.body.style.overflow = "hidden";
  closeButton.focus({ preventScroll: true });

  const photoReady = loadPhoto(letter);

  // No show the second time around, or for people who turn animations off.
  if (!letter.photo || alreadyDeveloped.has(index) || reducedMotion.matches) {
    stage.classList.add("fade");
    await photoReady;
    if (run !== currentRun) return;
    showLetter();
    return;
  }

  // 1. The envelope shakes (for as long as the photo takes to load).
  overlay.classList.add("revealing");
  frame.classList.add("waiting");
  caption.classList.remove("writing");
  caption.classList.add("unwritten");
  setDeveloped(0);
  stage.classList.add("shake");
  const [hasPhoto] = await Promise.all([photoReady, wait(750)]);
  if (run !== currentRun) return;
  stage.classList.remove("shake");
  if (!hasPhoto) {
    finishReveal();
    return;
  }

  // 2. It opens and a blank Polaroid flies out.
  spread.classList.add("visible");
  markLongLetter();
  const place = placePolaroid();
  flap.classList.add("open");
  await wait(420);
  if (run !== currentRun) return;
  paper.classList.add("out");
  await wait(560);
  if (run !== currentRun) return;
  const landed = ejectPolaroid(place);
  stage.classList.add("fade");
  await landed;
  if (run !== currentRun) return;

  // 3. The photo develops.
  await develop(run);
  if (run !== currentRun) return;

  // 4. Flash, hearts, and the caption writes itself.
  celebrate();
  await wait(300);
  if (run !== currentRun) return;
  caption.classList.add("writing");
  caption.classList.remove("unwritten");
  await wait(1500);
  if (run !== currentRun) return;

  // 5. The letter slides in around it.
  finishReveal();
}

function markLongLetter() {
  spread.classList.toggle("long", spread.offsetHeight > window.innerHeight);
}

function showLetter() {
  finishReveal();
  spread.classList.add("unfold");
  markLongLetter();
}

function skipReveal() {
  currentRun++;
  finishReveal();
  markLongLetter();
}

function closeLetter() {
  if (openIndex === null) return;
  currentRun++;
  frame.getAnimations().forEach((animation) => animation.cancel());
  overlay.querySelectorAll(".sparkle").forEach((bit) => bit.remove());
  overlay.classList.remove("active", "revealing");
  spread.classList.remove("visible", "unfold", "long");
  stage.classList.remove("fade", "shake");
  document.body.style.overflow = "";
  grid.children[openIndex].focus({ preventScroll: true });
  openIndex = null;
}

overlay.addEventListener("click", (event) => {
  if (closeButton.contains(event.target)) return;
  if (overlay.classList.contains("revealing")) {
    // A tap skips ahead; letting go after a wiggle doesn't.
    if (event.detail === 0 || dragged < 12) skipReveal();
  } else if (event.target === overlay) {
    closeLetter();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLetter();
});
