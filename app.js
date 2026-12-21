"use strict";

const viewport = document.querySelector("#viewport");
const scene = document.querySelector("#scene");
const card = document.querySelector("#card");
const voice = document.querySelector("#voice");
const play = document.querySelector("#play");
const status = document.querySelector("#audioStatus");
const svgNS = "http://www.w3.org/2000/svg";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const width = 2172;
const height = 1610;
const originalFarmHeight = 724;
const startingMapCenterY = 442 + originalFarmHeight / 2;
const view = { x: 0, y: 0, scale: 1, w: 0, h: 0, min: 0 };
let opener;
let restoringMapFocus = false;
let selected;
let activeAnimal;
let audioContext;
let audioPlayback;
let cardIndex = 0;
let paintFrame = 0;
let inertia = 0;
let origin = { left: 0, top: 0 };

const uniqueAnimals = mapArt.filter(entry => entry.id === entry.animal);

function asset(id) {
  return `media/${id}.png`;
}

function makeAnimal({ id, animal, x, y, w, h, polygon }) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "animal";
  button.dataset.animal = animal;
  button.dataset.sprite = id;
  button.setAttribute("aria-label", animals[animal].name);
  Object.assign(button.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
  const image = new Image();
  image.src = `media/tap/${id}.png`;
  image.decoding = "async";
  image.alt = "";
  image.className = "tap-art";
  image.draggable = false;
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const area = document.createElementNS(svgNS, "polygon");
  area.setAttribute("points", polygon);
  svg.append(area);
  button.append(image, svg);
  button.addEventListener("click", event => {
    if (event.detail === 0) select(button);
  });
  button.addEventListener("focus", () => {
    viewport.scrollLeft = viewport.scrollTop = 0;
    if (card.open || restoringMapFocus || !button.matches(":focus-visible")) return;
    const px = view.x + (x + w / 2) * view.scale;
    const py = view.y + (y + h / 2) * view.scale;
    if (px < 0 || px > view.w || py < 0 || py > view.h) {
      view.x += view.w / 2 - px;
      view.y += view.h / 2 - py;
      render();
    }
  });
  scene.append(button);
}

function clamp(value, lower, upper) {
  return Math.min(upper, Math.max(lower, value));
}

function axis(offset, viewportSize, imageSize) {
  return imageSize <= viewportSize
    ? (viewportSize - imageSize) / 2
    : clamp(offset, viewportSize - imageSize, 0);
}

function constrain() {
  view.x = axis(view.x, view.w, width * view.scale);
  view.y = axis(view.y, view.h, height * view.scale);
}

function paint() {
  paintFrame = 0;
  scene.style.transform = `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`;
}

function render() {
  constrain();
  if (!paintFrame) paintFrame = requestAnimationFrame(paint);
}

function readOrigin() {
  const { left, top } = viewport.getBoundingClientRect();
  origin = { left, top };
}

function stopInertia() {
  cancelAnimationFrame(inertia);
  inertia = 0;
}

function resize() {
  const w = viewport.clientWidth;
  const h = viewport.clientHeight;
  if (!w || !h) return;
  readOrigin();
  if (w === view.w && h === view.h) return;
  stopInertia();
  const first = !view.w;
  const worldX = first ? width / 2 : (view.w / 2 - view.x) / view.scale;
  const worldY = first ? startingMapCenterY : (view.h / 2 - view.y) / view.scale;
  Object.assign(view, { w, h });
  const cover = Math.max(w / width, h / height);
  view.min = cover;
  if (first) {
    view.scale = Math.max(cover, w / width, h / originalFarmHeight);
  } else {
    view.scale = clamp(view.scale, cover, Math.max(2.4, cover));
  }
  view.x = w / 2 - worldX * view.scale;
  view.y = h / 2 - worldY * view.scale;
  render();
}

function zoom(previous, current, factor) {
  const ratio = clamp(view.scale * factor, view.min, Math.max(2.4, view.min)) / view.scale;
  view.x = current.x - (previous.x - view.x) * ratio;
  view.y = current.y - (previous.y - view.y) * ratio;
  view.scale *= ratio;
  render();
}

const pointers = new Map();
let gesture = null;

function point(event) {
  return { x: event.clientX - origin.left, y: event.clientY - origin.top };
}

function midpoint(a, b) {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function coast(event, drag) {
  if (event.pointerType !== "touch" || reducedMotion.matches || drag.pinched || selected) return;
  if (event.timeStamp - drag.lastMove > 80) return;
  let vx = clamp(drag.vx, -1.6, 1.6);
  let vy = clamp(drag.vy, -1.6, 1.6);
  let time = performance.now();

  function step(now) {
    const dt = clamp(now - time, 0, 34);
    time = now;
    const x = view.x + vx * dt;
    const y = view.y + vy * dt;
    view.x = x;
    view.y = y;
    constrain();
    // The animation frame already batches this write.
    if (paintFrame) cancelAnimationFrame(paintFrame);
    paint();
    const decay = Math.exp(-dt / 145);
    vx = view.x === x ? vx * decay : 0;
    vy = view.y === y ? vy * decay : 0;
    inertia = Math.hypot(vx, vy) > .035 ? requestAnimationFrame(step) : 0;
  }

  if (Math.hypot(vx, vy) > .12) inertia = requestAnimationFrame(step);
}

viewport.addEventListener("pointerdown", event => {
  if (event.button !== 0 || pointers.size >= 2 || card.open || selected) return;
  event.preventDefault();
  if (!pointers.size) {
    stopInertia();
    readOrigin();
    gesture = {
      start: point(event),
      moved: false,
      pinched: false,
      target: event.target.closest(".animal"),
      x: view.x,
      y: view.y,
      vx: 0,
      vy: 0,
      lastMove: event.timeStamp
    };
  } else {
    gesture.moved = gesture.pinched = true;
  }
  pointers.set(event.pointerId, point(event));
  viewport.setPointerCapture(event.pointerId);
});

viewport.addEventListener("pointermove", event => {
  const previous = pointers.get(event.pointerId);
  if (!previous) return;
  const next = point(event);
  pointers.set(event.pointerId, next);
  if (pointers.size === 2) {
    const ids = pointers.keys();
    const first = ids.next().value;
    const other = pointers.get(first === event.pointerId ? ids.next().value : first);
    zoom(midpoint(previous, other), midpoint(next, other),
      Math.max(1, distance(next, other)) / Math.max(1, distance(previous, other)));
  } else if (gesture.moved || distance(gesture.start, next) >= 7) {
    if (!gesture.moved) viewport.classList.add("dragging");
    gesture.moved = true;
    const dt = Math.max(4, event.timeStamp - gesture.lastMove);
    gesture.vx = (next.x - previous.x) / dt;
    gesture.vy = (next.y - previous.y) / dt;
    gesture.lastMove = event.timeStamp;
    view.x = gesture.x + next.x - gesture.start.x;
    view.y = gesture.y + next.y - gesture.start.y;
    render();
  }
});

function endPointer(event) {
  if (!pointers.has(event.pointerId)) return;
  pointers.delete(event.pointerId);
  if (pointers.size) {
    gesture.start = pointers.values().next().value;
    gesture.x = view.x;
    gesture.y = view.y;
    return;
  }
  viewport.classList.remove("dragging");
  if (event.type === "pointerup") {
    if (gesture.moved) {
      coast(event, gesture);
    } else if (distance(gesture.start, point(event)) < 7) {
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest(".animal");
      if (target && target === gesture.target) select(target);
    }
  }
  gesture = null;
}

for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
  viewport.addEventListener(name, endPointer);
}
viewport.addEventListener("wheel", event => {
  event.preventDefault();
  stopInertia();
  const anchor = point(event);
  zoom(anchor, anchor, Math.exp(-event.deltaY * (event.deltaMode ? .035 : .002)));
}, { passive: false });

viewport.addEventListener("keydown", event => {
  if (event.target !== viewport || card.open) return;
  const delta = { ArrowLeft: [1,0], ArrowRight: [-1,0], ArrowUp: [0,1], ArrowDown: [0,-1] }[event.key];
  if (!delta) return;
  event.preventDefault();
  stopInertia();
  view.x += delta[0] * view.w * .34;
  view.y += delta[1] * view.h * .34;
  render();
});

function select(button) {
  if (selected || card.open) return;
  stopInertia();
  selected = button;
  button.classList.add("is-selected");
  setTimeout(() => {
    button.classList.remove("is-selected");
    selected = null;
    if (!viewport.hidden) openCard(button);
  }, reducedMotion.matches ? 50 : 210);
}

function resetAudio() {
  const playback = audioPlayback;
  audioPlayback = null;
  playback?.abort.abort();
  if (playback?.source) {
    playback.source.onended = null;
    playback.source.stop();
  }
  voice.pause();
  voice.removeAttribute("src");
  voice.load();
  if (audioContext?.state === "running") audioContext.suspend().catch(() => {});
  play.textContent = "▶︎  Послушать";
}

const cardScroll = document.querySelector("#cardScroll");
const illustration = document.querySelector("#animalArt");

function showIllustration(animal, sprite, preview) {
  const file = `media/cards/${animal}.webp`;
  // Hide the previous animal while decoding the next. If this detailed drawing
  // has not been visited offline yet, the original silhouette is in the shell.
  if (preview?.complete && preview.naturalWidth) {
    illustration.onload = illustration.onerror = null;
    illustration.src = preview.currentSrc || preview.src;
    illustration.classList.add("picture-ready");
    const detailed = new Image();
    detailed.onload = () => {
      if (activeAnimal === animals[animal]) illustration.src = detailed.src;
    };
    detailed.src = file;
    return;
  }
  illustration.classList.remove("picture-ready");
  illustration.onload = () => illustration.classList.add("picture-ready");
  illustration.onerror = () => {
    illustration.onerror = null;
    illustration.src = asset(sprite);
  };
  illustration.src = file;
}

function showAnimal(animal, sprite, preview) {
  activeAnimal = animals[animal];
  const { name, sound, recording } = activeAnimal;
  document.querySelector("#soundWord").textContent = sound;
  document.querySelector("#animalName").textContent = name;
  showIllustration(animal, sprite, preview);
  fillDetails(cardScroll, animal);
  resetAudio();
  play.hidden = !recording;
  status.textContent = recording ? "" : "Пока нет подтверждённой записи.";
  cardScroll.scrollTop = 0;
}

function openCard(button) {
  opener = button;
  cardIndex = uniqueAnimals.findIndex(entry => entry.animal === button.dataset.animal);
  showAnimal(button.dataset.animal, button.dataset.sprite);
  card.showModal();
  cardScroll.scrollTop = 0;
  document.querySelector("#animalName").focus({ preventScroll: true });
}


function fillDetails(root, animal) {
  const { habitat, behavior, facts } = animals[animal];
  const entries = animalDetails[animal];
  const sections = [
    { title: "О животном", topics: entries?.slice(0, 2) ?? [{ paragraphs: [habitat, behavior] }] },
    { title: "Интересные факты", topics: entries?.slice(2) ?? [{ paragraphs: facts }] }
  ];
  root.querySelector("[data-card-details]").replaceChildren(...sections.map(section => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = section.title;
    const body = document.createElement("div");
    body.className = "detail-copy";
    for (const topic of section.topics) {
      const group = document.createElement("div");
      if (topic.title) {
        const heading = document.createElement("h3");
        heading.textContent = topic.title;
        group.append(heading);
      }
      for (const text of topic.paragraphs) {
        const p = document.createElement("p");
        p.textContent = text;
        group.append(p);
      }
      body.append(group);
    }
    details.append(summary, body);
    return details;
  }));
}

const indexFor = direction => (cardIndex + direction + uniqueAnimals.length) % uniqueAnimals.length;
let swipe, slide;
function displayIndex(index, preview) {
  cardIndex = index;
  const { animal, id } = uniqueAnimals[index];
  showAnimal(animal, id, preview);
}
function removeSlide() {
  swipe = null;
  if (!slide) return;
  const prev = slide;
  slide = null;
  prev.animations.forEach(animation => animation.cancel());
  prev.layer.remove();
  card.classList.remove("card-sliding");
}
function makePreview(entry) {
  const page = cardScroll.cloneNode(true);
  for (const element of [page, ...page.querySelectorAll("[id]")]) {
    if (element.id) element.classList.add("preview-" + element.id);
    element.removeAttribute("id");
    element.removeAttribute("aria-live");
    element.removeAttribute("tabindex");
  }
  page.classList.add("card-preview");
  page.inert = true;
  if (entry) {
    const model = animals[entry.animal];
    page.querySelector(".preview-animalName").textContent = model.name;
    page.querySelector(".preview-soundWord").textContent = model.sound;
    page.querySelector(".preview-play").textContent = "▶︎  Послушать";
    page.querySelector(".preview-play").hidden = !model.recording;
    page.querySelector(".preview-audioStatus").textContent = "";
    const art = page.querySelector(".preview-animalArt");
    const detailed = new Image();
    art.src = asset(entry.id);
    art.classList.add("picture-ready");
    detailed.onload = () => { art.src = detailed.src; };
    detailed.src = `media/cards/${entry.animal}.webp`;
    fillDetails(page, entry.animal);
  } else {
    const art = page.querySelector(".preview-animalArt");
    art.classList.add("picture-ready");
  }
  return page;
}
function beginSlide(direction) {
  const outgoingScroll = cardScroll.scrollTop;
  const layer = document.createElement("div");
  layer.className = "card-slide-layer";
  layer.setAttribute("aria-hidden", "true");
  layer.inert = true;
  const outgoing = makePreview();
  const incoming = makePreview(uniqueAnimals[indexFor(direction)]);
  layer.append(outgoing, incoming);
  cardScroll.after(layer);
  outgoing.scrollTop = outgoingScroll;
  card.classList.add("card-sliding");
  slide = { layer, outgoing, incoming, direction, width: cardScroll.clientWidth, offset: 0, animations: [], settling: false };
  placeSlide(0);
}
const translateCard = offset => `translate3d(${offset}px,0,0)`;
function placeSlide(offset) {
  slide.offset = offset;
  slide.outgoing.style.transform = translateCard(offset);
  slide.incoming.style.transform = translateCard(offset + slide.direction * slide.width);
}
function settleSlide(commit) {
  if (!slide || slide.settling) return;
  const session = slide;
  session.settling = true;
  const target = commit ? -session.direction * session.width : 0;
  if (commit) resetAudio();
  const options = { duration: Math.min(290, Math.max(140, Math.abs(target - session.offset) * .55)), easing: "cubic-bezier(.2,.72,.24,1)", fill: "forwards" };
  const endpoints = [0, session.direction * session.width];
  session.animations = [session.outgoing, session.incoming].map((page, i) => page.animate(
    [{ transform: translateCard(session.offset + endpoints[i]) }, { transform: translateCard(target + endpoints[i]) }], options));
  Promise.all(session.animations.map(animation => animation.finished)).then(() => {
    if (slide !== session) return;
    if (commit && card.open) displayIndex(indexFor(session.direction), session.incoming.querySelector('.preview-animalArt'));
    removeSlide();
  }).catch(() => {});
}
function stepCard(direction) {
  if (!card.open || slide) return;
  if (reducedMotion.matches) return displayIndex(indexFor(direction));
  beginSlide(direction);
  settleSlide(true);
}

card.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  stepCard(event.key === "ArrowRight" ? 1 : -1);
});
card.addEventListener("close", removeSlide);

cardScroll.addEventListener("pointerdown", event => {
  if (event.pointerType === "mouse" || !event.isPrimary || slide || event.target.closest("button, a")) return;
  swipe = { id: event.pointerId, x: event.clientX, y: event.clientY, lock: null };
});
cardScroll.addEventListener("pointermove", event => {
  if (!swipe || swipe.id !== event.pointerId) return;
  const dx = event.clientX - swipe.x, dy = event.clientY - swipe.y;
  if (!swipe.lock) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return;
    swipe.lock = Math.abs(dx) > Math.abs(dy) * 1.3 ? "x" : "y";
  }
  if (swipe.lock !== "x" || reducedMotion.matches) return;
  const direction = dx < 0 ? 1 : -1;
  if (slide && slide.direction !== direction) {
    const gesture = swipe;
    removeSlide();
    swipe = gesture;
  }
  if (!slide) beginSlide(direction);
  placeSlide(Math.max(-slide.width, Math.min(slide.width, dx)));
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
  cardScroll.addEventListener(name, event => {
    if (!swipe || swipe.id !== event.pointerId) return;
    const gesture = swipe;
    swipe = null;
    const dx = event.clientX - gesture.x;
    const commit = name === "pointerup" && gesture.lock === "x" && Math.abs(dx) >= 48;
    if (slide) settleSlide(commit);
    else if (commit) displayIndex(indexFor(dx < 0 ? 1 : -1));
  });
}
let swallowClickUntil = 0;
cardScroll.addEventListener("pointerup", () => {
  if (slide) swallowClickUntil = performance.now() + 350;
});
cardScroll.addEventListener("click", event => {
  if (performance.now() > swallowClickUntil) return;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);
window.addEventListener("resize", removeSlide);

function unlockCachedAudio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context || !/^https?:$/.test(location.protocol) || !navigator.serviceWorker?.controller) return null;
  try {
    audioContext ??= new Context();
    return audioContext.resume().then(() => audioContext, () => null);
  } catch {
    return null;
  }
}

async function playCached(src, playback, unlocked) {
  const context = await unlocked;
  if (!context || audioPlayback !== playback) throw new Error("Offline audio player is unavailable");
  const response = await fetch(src, { signal: playback.abort.signal });
  if (!response.ok) throw new Error("Audio is not available");
  const buffer = await context.decodeAudioData(await response.arrayBuffer());
  if (audioPlayback !== playback) return;
  const source = context.createBufferSource();
  playback.source = source;
  source.buffer = buffer;
  source.connect(context.destination);
  source.onended = () => {
    if (audioPlayback !== playback) return;
    playback.source = null;
    resetAudio();
  };
  source.start();
}

play.addEventListener("click", async () => {
  if (!activeAnimal?.recording) return;
  if (audioPlayback) {
    resetAudio();
    return;
  }

  const { file, format = "mp3" } = activeAnimal.recording;
  const src = `media/${file}.${format}`;
  const playback = { abort: new AbortController(), source: null };
  audioPlayback = playback;
  status.textContent = "";
  play.textContent = "■  Остановить";
  // Unlock within the user gesture, before any asynchronous network or decode.
  const unlocked = unlockCachedAudio();

  try {
    if (navigator.onLine || !unlocked) {
      voice.src = src;
      try {
        await voice.play();
        return;
      } catch (error) {
        if (!unlocked) throw error;
      }
    }
    if (audioPlayback === playback) await playCached(src, playback, unlocked);
  } catch {
    if (audioPlayback !== playback) return;
    resetAudio();
    status.textContent = "Запись не загрузилась. Попробуй ещё раз.";
  }
});
voice.addEventListener("ended", () => {
  if (audioPlayback && !audioPlayback.source) resetAudio();
});

function closeCard() {
  restoringMapFocus = true;
  activeAnimal = null;
  resetAudio();
  card.close();
}

document.querySelector("#closeCard").onclick = closeCard;
card.addEventListener("cancel", event => {
  event.preventDefault();
  closeCard();
});
card.addEventListener("close", () => {
  // Safari can scroll overflow containers when restoring focus.
  const { x, y } = view;
  opener?.focus({ preventScroll: true });
  view.x = x;
  view.y = y;
  viewport.scrollLeft = viewport.scrollTop = 0;
  restoringMapFocus = false;
  render();
});

const chapter = document.querySelector("#openFarm");
const back = document.querySelector("#backToChapters");
const shelf = document.querySelector("#shelf");
const shelfHeader = document.querySelector("#shelfHeader");
const main = document.querySelector("main");

function showFarm(open) {
  stopInertia();
  shelf.hidden = shelfHeader.hidden = open;
  viewport.hidden = back.hidden = !open;
  main.classList.toggle("map-open", open);
  if (open) resize();
  (open ? back : chapter).focus({ preventScroll: true });
}

chapter.onclick = () => showFarm(true);
back.onclick = () => showFarm(false);
card.addEventListener("click", event => {
  if (event.target === card) closeCard();
});

// Build the map only when the chapter is opened.
chapter.addEventListener("click", () => {
  const panorama = document.querySelector(".panorama");
  panorama.src = panorama.dataset.src;
  mapArt.forEach(makeAnimal);
}, { once: true });
new ResizeObserver(resize).observe(viewport);

const firstRun = document.querySelector("#firstRun");
const firstRunKey = "learn-animals:onboarding-seen";
function rememberGuide() {
  try { localStorage.setItem(firstRunKey, "1"); } catch {}
}
firstRun.addEventListener("submit", rememberGuide);
firstRun.addEventListener("cancel", rememberGuide);
firstRun.addEventListener("close", () => chapter.focus({ preventScroll: true }));
// Don't block the app if storage is disabled; the guide remains dismissible.
let hasSeenGuide = false;
try { hasSeenGuide = localStorage.getItem(firstRunKey) === "1"; } catch {}
if (!hasSeenGuide) firstRun.showModal();
