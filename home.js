// The Home page: a dramatic opening, then the three cards develop.

// PHOTOS IN THE OPENING: the first is the big one in the middle, and up to
// eight more burst out around it. "focus" picks the part of the picture to
// keep in the square, and "turn" straightens a sideways photo.
const openingPhotos = [
  { file: "photos/sophia-pinkwall-web.jpg", focus: "50% 40%" },
  { file: "photos/memory-4.jpg", focus: "50% 45%" },
  { file: "photos/memory-2.jpg", focus: "70% 50%" },
  { file: "photos/memory-3.jpg", focus: "60% 50%" },
  { file: "photos/memory-6.jpg" },
  { file: "photos/memory-7.jpg", focus: "45% 50%" },
  { file: "photos/memory-1.jpg", focus: "100% 50%" },
  { file: "photos/memory-5.jpg", focus: "30% 50%" },
  { file: "photos/memory-8.jpg", turn: 90 }
];
const openingTitle = "Toufers Digital Scrapbook";

// Where each photo lands, as fractions of the screen: [across, down, tilt].
const wideSpots = [
  [0.5, 0.4, -3],
  [0.31, 0.24, -9], [0.69, 0.23, 8], [0.12, 0.3, 7], [0.88, 0.31, -8],
  [0.28, 0.63, 6], [0.72, 0.62, -7], [0.1, 0.71, -6], [0.9, 0.72, 9]
];
const tallSpots = [
  [0.5, 0.41, -3],
  [0.22, 0.17, -9], [0.77, 0.16, 8], [0.12, 0.38, 7], [0.88, 0.37, -8],
  [0.22, 0.61, 6], [0.78, 0.6, -7], [0.5, 0.1, 3], [0.5, 0.67, -4]
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* THE OPENING */

const DEVELOPING = [
  { filter: "blur(10px) sepia(.65) saturate(.15) contrast(.55) brightness(1.2)" },
  { filter: "blur(5px) sepia(.6) saturate(.25) contrast(.75) brightness(1.1)", offset: 0.45 },
  { filter: "blur(0) sepia(0) saturate(1) contrast(1) brightness(1)" }
];

function buildOpening() {
  const add = (parent, className, tag = "div") => {
    const element = document.createElement(tag);
    element.className = className;
    parent.appendChild(element);
    return element;
  };

  const stage = add(document.body, "opening-stage");
  const night = add(stage, "opening-night");
  for (let i = 0; i < 46; i++) {
    const star = add(night, "opening-star", "span");
    star.textContent = i % 3 ? "✦" : "✧";
    star.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;font-size:${5 + Math.random() * 13}px`;
    star.animate([{ opacity: 0.1 }, { opacity: 0.8 }, { opacity: 0.1 }],
      { duration: 1400 + Math.random() * 1800, delay: -Math.random() * 3000, iterations: Infinity });
  }

  const shaker = add(stage, "opening-shaker");
  const spots = innerWidth > innerHeight ? wideSpots : tallSpots;
  const polaroids = openingPhotos.slice(0, spots.length).map((photo, i) => {
    const element = add(shaker, i === 0 ? "opening-polaroid hero" : "opening-polaroid");
    const picture = add(element, "opening-picture");
    const image = add(picture, "", "img");
    image.alt = "";
    image.src = photo.file;
    image.style.objectPosition = photo.focus || "center";
    if (photo.turn) image.style.transform = `rotate(${photo.turn}deg)`;
    const [across, down, tilt] = spots[i];
    element.style.left = `${across * innerWidth - element.offsetWidth / 2}px`;
    element.style.top = `${down * innerHeight - element.offsetHeight / 2}px`;
    return { element, picture, image, across, down, tilt, ready: image.decode().catch(() => {}) };
  });

  const shade = add(stage, "opening-shade");
  const title = add(stage, "opening-title");
  title.setAttribute("aria-hidden", "true");
  const letters = openingTitle.split(" ").flatMap((word, i) => {
    if (i) title.append(" ");
    const holder = add(title, "word", "span");
    return [...word].map((character) => {
      const letter = add(holder, "", "span");
      letter.textContent = character;
      return letter;
    });
  });

  const flash = add(stage, "opening-flash");
  const skip = add(stage, "opening-skip", "button");
  skip.type = "button";
  skip.textContent = "skip";
  return { stage, night, shaker, polaroids, shade, title, letters, flash };
}

const keep = (options) => ({ fill: "forwards", ...options });

function developPhoto({ picture, image }, duration) {
  image.animate(DEVELOPING, keep({ duration }));
  return picture.animate([{ opacity: 1 }, { opacity: 0 }],
    keep({ duration: duration * 0.75, easing: "ease-in", pseudoElement: "::after" })).finished;
}

function shake(shaker, size, duration) {
  const at = (x, y, turn) => ({ transform: `translate(${x * size}px, ${y * size}px) rotate(${turn * size / 12}deg)` });
  shaker.animate([at(0, 0, 0), at(-1, 0.8, -1), at(0.9, -0.7, 1), at(-0.6, -0.5, -0.6), at(0.4, 0.4, 0.4), at(0, 0, 0)], { duration });
}

async function playOpening(scene, stopped) {
  const { night, shaker, polaroids, shade, letters, flash } = scene;
  const [hero, ...others] = polaroids;
  const step = async (promise) => {
    await Promise.race([promise, stopped]);
    return scene.over;
  };

  // 1. Out of the dark, a blank Polaroid slams down.
  if (await step(Promise.all([Promise.race([hero.ready, wait(5000)]), wait(500)]))) return;
  hero.element.animate([
    { opacity: 0, transform: "scale(5) rotate(38deg)", easing: "cubic-bezier(.6,0,.9,.5)" },
    { opacity: 1, transform: `scale(.93) rotate(${hero.tilt - 3}deg)`, offset: 0.7, easing: "ease-out" },
    { opacity: 1, transform: `scale(1.04) rotate(${hero.tilt + 1}deg)`, offset: 0.86 },
    { opacity: 1, transform: `scale(1) rotate(${hero.tilt}deg)` }
  ], keep({ duration: 850 }));
  if (await step(wait(590))) return;
  shake(shaker, 14, 480);

  // 2. It develops while the camera slowly pushes in.
  if (await step(wait(350))) return;
  shaker.animate([{ scale: 1 }, { scale: 1.09 }], keep({ duration: 2500, easing: "ease-in-out" }));
  developPhoto(hero, 2300);
  if (await step(Promise.all([wait(2500), Promise.race([Promise.all(others.map((p) => p.ready)), wait(5000)])]))) return;

  // 3. Flash! The other memories burst out from behind it.
  flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }], { duration: 750, easing: "ease-out" });
  if (await step(wait(80))) return;
  shaker.animate([{ scale: 1.09 }, { scale: 1 }], keep({ duration: 700, easing: "cubic-bezier(.1,.8,.2,1)" }));
  shake(shaker, 10, 500);
  others.forEach((polaroid, i) => {
    const x = (hero.across - polaroid.across) * innerWidth;
    const y = (hero.down - polaroid.down) * innerHeight;
    const spin = polaroid.across < 0.5 ? 300 : -300;
    polaroid.element.animate([
      { opacity: 1, transform: `translate(${x}px, ${y}px) scale(.4) rotate(${polaroid.tilt + spin}deg)`, easing: "cubic-bezier(.1,.75,.3,1)" },
      { opacity: 1, transform: `translate(${-x * 0.06}px, ${-y * 0.06}px) scale(1.08) rotate(${polaroid.tilt - 4}deg)`, offset: 0.75, easing: "ease-in-out" },
      { opacity: 1, transform: `translate(0, 0) scale(1) rotate(${polaroid.tilt}deg)` }
    ], keep({ duration: 950, delay: i * 45 }));
    wait(500 + i * 90).then(() => scene.over || developPhoto(polaroid, 1700));
  });

  // 4. The title lights up, letter by letter.
  if (await step(wait(1100))) return;
  shade.animate([{ opacity: 0 }, { opacity: 1 }], keep({ duration: 600 }));
  letters.forEach((letter, i) => letter.animate([
    { opacity: 0, transform: "translateY(26px) scale(2.2) rotate(12deg)", filter: "blur(8px)" },
    { opacity: 1, transform: "translateY(-4px) scale(1.12)", filter: "blur(0)", offset: 0.7 },
    { opacity: 1, transform: "none", filter: "blur(0)" }
  ], keep({ duration: 520, delay: i * 48, easing: "ease-out" })));
  if (await step(wait(letters.length * 48 + 1500))) return;

  // 5. Everything flies past the camera and Home appears.
  polaroids.forEach((polaroid, i) => {
    const x = (polaroid.across - 0.5) * innerWidth * 2.4;
    const y = (polaroid.down - 0.45) * innerHeight * 2.4;
    polaroid.element.animate([
      { opacity: 1, transform: `scale(1) rotate(${polaroid.tilt}deg)` },
      { opacity: 1, offset: 0.6 },
      { opacity: 0, transform: `translate(${x}px, ${y}px) scale(4) rotate(${polaroid.tilt * 5}deg)` }
    ], keep({ duration: 850, delay: i === 0 ? 120 : 0, easing: "cubic-bezier(.6,0,.9,.5)" }));
  });
  scene.title.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.7)" }], keep({ duration: 600, easing: "ease-in" }));
  if (await step(wait(620))) return;
  flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 900 });
  if (await step(wait(270))) return;
  document.documentElement.classList.remove("opening");
  night.style.opacity = 0;
  shade.style.visibility = "hidden";
  startCards();
  await step(wait(650));
}

async function opening() {
  const scene = buildOpening();
  let stop;
  const stopped = new Promise((resolve) => { stop = resolve; });
  const skip = () => { scene.over = true; stop(); };
  const onKey = (event) => {
    if (["Escape", "Enter", " "].includes(event.key)) { event.preventDefault(); skip(); }
  };
  scene.stage.addEventListener("click", skip);
  document.addEventListener("keydown", onKey);

  try {
    await playOpening(scene, stopped);
  } finally {
    document.removeEventListener("keydown", onKey);
    document.documentElement.classList.remove("opening");
    startCards();
    scene.stage.style.pointerEvents = "none";
    if (scene.over) await scene.stage.animate([{ opacity: 1 }, { opacity: 0 }], keep({ duration: 300 })).finished;
    scene.stage.remove();
  }
}

/* THE THREE CARDS: each develops the first time it comes on screen */

const cards = document.querySelectorAll(".home-card");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let cardsStarted = false;

function pictureReady(card) {
  const picture = new Image();
  picture.src = getComputedStyle(card.querySelector(".thumb")).backgroundImage.slice(5, -2);
  return picture.decode().catch(() => {});
}

function startCards() {
  if (cardsStarted || calm) return;
  cardsStarted = true;
  const watcher = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(async ({ target: card }, order) => {
      watcher.unobserve(card);
      await pictureReady(card);
      card.style.setProperty("--wait", `${0.2 + order * 0.45}s`);
      card.classList.replace("blank", "develop");
    });
  }, { threshold: 0.3 });
  cards.forEach((card) => watcher.observe(card));
}

if (!calm) cards.forEach((card) => card.classList.add("blank"));
if (document.documentElement.classList.contains("opening")) opening();
else startCards();
