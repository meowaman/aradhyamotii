/*
  PERSONALISE THESE TWO ITEMS LATER:
  1) Add your PNG as assets/your-image.png (the intro will include it automatically).
  2) Replace LETTER_TEXT with your final apology letter. Keep the \n line breaks where you want paragraphs.
*/
const LETTER_TEXT = "Aradhya,\n\nI genuinely don't know where to begin, but I want to apologise to you from the bottom of my heart for every thing I did to you. I know u asked me if I ever found you rude, and I told you that you never were, at least not to me. I meant every word of that and I am still saying that. I also remember promising you that I would never burst out at you in anger and on that very same day I did exactly that. I really misunderstood your message and got angry and ended up sending you paragraphs that were incredibly rude and harsh. Things like telling you to respect my boundaries and not cross your limits were things I should never have said to you in the way I did. I was in the car, I misinterpreted what you had written, and I reacted without even properly reading or thinking about what I was sending. But I don't want to use that as an excuse, because regardless of what was going through my mind, you did not deserve to be spoken to like that. And what makes me feel even worse is that this happened almost one or two weeks ago, and I still didn't properly apologise to you for it. Text pe sorry likha tha that too with wrong spelling (soory). I know that saying sorry this late doesn't undo anything, but I genuinely regret taking so long to acknowledge my mistake and apologise for hurting you. You deserved an apology much earlier, and I'm truly sorry for not giving you one.\n\nThere's something else I am very guilty of. Whenever we had arguments or misunderstandings in the past, you were almost always the one who reached out first. You were the one who tried to make things right, cleared up misunderstandings and apologised when the mistake wasn't yours to begin with. And I kept letting you do that. I rarely took the initiative to come forward myself (only once that too jab Shivam ne bola, soryryryyry), even when I knew I was at fault. Looking back, I realise how unfair that was to you. You shouldn't always have had to be the one putting your pride aside and making an effort to fix things. I should have done that too, and I'm really sorry that I didn't. Honestly, sometimes I think that if someone had treated me the way I have treated you, I probably would have walked away from that friendship a long time ago. But you didn't. Despite everything, you never gave up on trying to make things right. Even after our arguments and misunderstandings, you were almost always the one who reached out first, tried to clear things up, and made an effort to fix things between us. And I don't think I've ever properly thanked you for that. So, genuinely, thank you for being so patient with me and for making that effort, even when I didn't do the same.\n\nI also know that I've made you countless promises in the past, only to break them later. And honestly, I understand if my words don't mean much to you anymore. I know I can't simply make another promise and expect you to believe it just because I've said it. But I genuinely want to change this time, not just say that I will. I want to become more mindful of my words, control my anger, understand things before reacting, and, most importantly, learn to approach you myself whenever something goes wrong instead of waiting for you to make everything okay. I would try to be the Aman you got to know in those first one or two months when we started talking. Not because I want to pretend that nothing has changed, but because I want to bring back the best parts of myself that I somehow stopped sharing with you. I know that rebuilding trust takes time, and I don't expect everything to become normal just because I've written this letter. I just want you to know that I recognise where I've gone wrong, I genuinely regret hurting you, and I don't want to keep repeating the same mistakes. I'm truly, truly, really really, genuienly genuienly soryryryryryyryryry, Aradhyaaaaa.";

const scenes = [...document.querySelectorAll(".scene")];
const $ = (id) => document.getElementById(id);
let activeScene = "opening";
let typingTimer = null;
let scratchComplete = false;

function showScene(id) {
  activeScene = id;
  scenes.forEach((scene) => {
    const active = scene.id === id;
    scene.classList.toggle("active", active);
    scene.setAttribute("aria-hidden", String(!active));
  });
  if (id === "scratchScene") setupScratchCard();
  if (id === "letterScene") startTyping();
  if (id === "finalScene") positionNoButton();
}

function playCredits(sceneId, rollId, nextSceneId) {
  showScene(sceneId);
  const roll = $(rollId);
  // Restart the CSS roll if the sequence is replayed.
  roll.style.animation = "none";
  void roll.offsetWidth;
  roll.style.animation = "";
  roll.addEventListener("animationend", () => {
    if (activeScene === sceneId) showScene(nextSceneId);
  }, { once: true });
}

$("openButton").addEventListener("click", () => playCredits("introCredits", "introRoll", "continueOne"));
$("continueOneButton").addEventListener("click", () => playCredits("sherCredits", "sherRoll", "exception"));

const apologyVideo = $("apologyVideo");
function beginVideo() {
  showScene("videoScene");
  $("videoFallback").hidden = true;
  apologyVideo.currentTime = 0;
  const playAttempt = apologyVideo.play();
  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => { $("videoFallback").hidden = false; });
  }
}
$("videoStartButton").addEventListener("click", beginVideo);
$("retryVideoButton").addEventListener("click", () => {
  apologyVideo.play().catch(() => { $("videoFallback").hidden = false; });
});
apologyVideo.addEventListener("ended", () => showScene("scratchScene"));
apologyVideo.addEventListener("error", () => {
  if (activeScene === "videoScene") $("videoFallback").hidden = false;
});

// Add the optional PNG to the opening credits only if the file exists.
const creditsImage = $("creditsImage");
creditsImage.addEventListener("load", () => { creditsImage.hidden = false; });
creditsImage.addEventListener("error", () => { creditsImage.hidden = true; });

// Scratch-card canvas. The coating fades away after roughly 75% is scratched.
function setupScratchCard() {
  if (scratchComplete) return;
  const canvas = $("scratchCanvas");
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
  gradient.addColorStop(0, "#f8e7a7");
  gradient.addColorStop(.52, "#f2d77f");
  gradient.addColorStop(1, "#ead084");
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, rect.width, rect.height);

  // A small number of quiet golden flecks, not a busy pattern.
  const flecks = [
    [0.16, 0.22, 1.2], [0.77, 0.18, 1], [0.87, 0.68, 1.4],
    [0.28, 0.78, .9], [0.58, 0.36, .8], [0.09, 0.64, .8]
  ];
  ctx.fillStyle = "rgba(255,255,255,.62)";
  flecks.forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(rect.width*x, rect.height*y, r, 0, Math.PI*2); ctx.fill(); });
  ctx.globalCompositeOperation = "destination-out";
}

let isScratching = false;
let lastPoint = null;
let scratchCheckCounter = 0;
function scratchAt(event) {
  if (scratchComplete) return;
  const canvas = $("scratchCanvas");
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const ctx = canvas.getContext("2d");
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 43;
  ctx.beginPath();
  if (lastPoint) {
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(x, y);
  } else {
    ctx.moveTo(x, y);
    ctx.lineTo(x + .1, y + .1);
  }
  ctx.stroke();
  lastPoint = { x, y };
  scratchCheckCounter++;
  if (scratchCheckCounter % 5 === 0) checkScratchProgress();
}
function checkScratchProgress() {
  const canvas = $("scratchCanvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const { width, height } = canvas;
  const pixels = ctx.getImageData(0, 0, width, height).data;
  let transparent = 0;
  let total = 0;
  const step = Math.max(8, Math.floor(Math.min(width, height) / 35));
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      total++;
      if (pixels[(y * width + x) * 4 + 3] < 80) transparent++;
    }
  }
  if (transparent / total >= .75) finishScratch();
}
function finishScratch() {
  if (scratchComplete) return;
  scratchComplete = true;
  $("scratchCanvas").style.opacity = "0";
  $("scratchCanvas").style.pointerEvents = "none";
  $("scratchHint").textContent = "";
  window.setTimeout(() => { $("toLetterButton").hidden = false; }, 850);
}
const scratchCanvas = $("scratchCanvas");
scratchCanvas.addEventListener("pointerdown", (event) => {
  if (scratchComplete) return;
  isScratching = true;
  lastPoint = null;
  scratchCanvas.setPointerCapture?.(event.pointerId);
  scratchAt(event);
});
scratchCanvas.addEventListener("pointermove", (event) => { if (isScratching) scratchAt(event); });
function stopScratch() { isScratching = false; lastPoint = null; checkScratchProgress(); }
scratchCanvas.addEventListener("pointerup", stopScratch);
scratchCanvas.addEventListener("pointercancel", stopScratch);
window.addEventListener("resize", () => {
  if (activeScene === "scratchScene" && !scratchComplete) setupScratchCard();
});
$("toLetterButton").addEventListener("click", () => showScene("letterScene"));

// Typewriter letter. The text is intentionally a placeholder until you provide your own words.
function startTyping() {
  window.clearInterval(typingTimer);
  const output = $("letterCopy");
  const skip = $("skipTypingButton");
  const next = $("letterContinueButton");
  output.textContent = "";
  next.hidden = true;
  skip.hidden = false;
  let index = 0;
  const typeNext = () => {
    if (index >= LETTER_TEXT.length) {
      window.clearInterval(typingTimer);
      typingTimer = null;
      skip.hidden = true;
      next.hidden = false;
      return;
    }
    const character = LETTER_TEXT[index++];
    output.textContent += character;
    const pause = ".!?\n".includes(character) ? 240 : 29;
    typingTimer = window.setTimeout(typeNext, pause);
  };
  typeNext();
}
$("skipTypingButton").addEventListener("click", () => {
  window.clearTimeout(typingTimer);
  typingTimer = null;
  $("letterCopy").textContent = LETTER_TEXT;
  $("skipTypingButton").hidden = true;
  $("letterContinueButton").hidden = false;
});
$("letterContinueButton").addEventListener("click", () => showScene("finalScene"));
$("yesButton").addEventListener("click", () => {
  showScene("thankYouScene");
});

// The No button playfully dodges the pointer; Yes remains still.
function positionNoButton() {
  const no = $("noButton");
  no.style.position = "relative";
  no.style.left = "0px";
  no.style.top = "0px";
}
function moveNoButton() {
  const area = $("finalButtons");
  const no = $("noButton");
  const areaRect = area.getBoundingClientRect();
  const buttonRect = no.getBoundingClientRect();
  const maxX = Math.max(0, (areaRect.width - buttonRect.width) / 2 - 12);
  const maxY = 54;
  const x = (Math.random() * 2 - 1) * maxX;
  const y = (Math.random() * 2 - 1) * maxY;
  no.style.position = "absolute";
  no.style.left = `calc(50% + ${x}px)`;
  no.style.top = `calc(50% + ${y}px)`;
  no.style.transform = "translate(-50%, -50%)";
}
$("noButton").addEventListener("pointerenter", moveNoButton);
$("noButton").addEventListener("focus", moveNoButton);
$("noButton").addEventListener("pointerdown", (event) => { event.preventDefault(); moveNoButton(); });
