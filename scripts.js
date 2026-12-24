// ===== PERSONALIZE HERE =====
const CARD = {
  herName: "my bubu bear",
  message: `My wifey, lovey pooh, and bubu bear

Merry Christmas! ❤️

As we celebrate this Christmas, I want to take this opportunity to tell you some things that have been on my mind and in my heart.
I want to take this opportunity to apologize for everything that had happened yesterday. From my fervent prayer during today's Christmas Eve Mass, mayda ko mga na-reflect about what happened to us in the past few days. Generally, I realized that I still have a lot to work on within myself. I understand fully na sometimes my insecurities and frustrations get the better of me, which affects you. I am taking full responsibility man han ngatanan na nanabo this year, the bad, the middle bad, and the very bad (sorry, nag-joke ak here hehehehe).

Furthermore, I realized na bagan it's unfair to you na I expect too much understanding ha imo, especially when you also have problems to deal with and considering the things that you've been through. I'm sorry for the times I have fallen short of the love, patience, and understanding you deserve. I want to be more mindful of your feelings, to understand you better, and to make you feel safe and loved. I know that promises alone aren't enough, so I'll do my best to show you through my actions.

I may not have everything figured out in life right now, but please know that one of my constant prayers whenever I go to church is for your happiness and success. Proud gud ako ha imo, and I hope life gives you all the beautiful things you've been working and praying for. I wish you more smiles, answered prayers, good health, and countless blessings in the coming year. I hope we continue to learn, understand, and grow together.

Maupay nga Pasko, my dearest bubu bear! I love you always. ❤️

P.S. I had so much fun during our movie date today! Thank you for spending part of your Christmas with me. I hope you get enough rest tonight and that your fever goes away na. Please take care of yourself, okay? Wishing you and your family safe travels to Catbalogan tomorrow. Enjoy your trip, my love, and don't forget to smile. See you again soon! ❤️`,
  coverPhoto: ""   // optional, e.g. "static/us.jpg"
};
// ============================

const $ = id => document.getElementById(id);
$("name").textContent = CARD.herName;
if (CARD.coverPhoto) {
  $("cover").style.backgroundImage = `url("${CARD.coverPhoto}")`;
  $("cover").classList.add("photo");
}

const audio = $("myAudio");
const card = document.querySelector(".card");
let musicStarted = false;

function playMusic() { musicStarted = true; audio.play().catch(() => {}); }
function openCard() {
  if (!card.classList.contains("open")) { card.classList.add("open"); show(0); }
  else if (page < pages.length - 1) show(page + 1);
  else card.classList.remove("open");
  if (!musicStarted) playMusic();   // browsers only allow sound after a tap
}
card.addEventListener("click", openCard);
card.addEventListener("keydown", e => {
  if (e.target !== card) return;
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard(); }
});
$("music").addEventListener("click", () => audio.paused ? playMusic() : audio.pause());

// falling snow
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 35; i++) {
    const f = document.createElement("span");
    f.className = "flake";
    f.textContent = "❄";
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 10 + Math.random() * 14 + "px";
    f.style.animationDuration = 7 + Math.random() * 8 + "s";
    f.style.animationDelay = -Math.random() * 15 + "s";
    document.body.appendChild(f);
  }
}

// split the letter into pages that fit the card, breaking between sentences
let pages = [""], page = 0;
function show(i) {
  page = i;
  $("message").textContent = pages[i].trim();
  $("count").textContent = `${i + 1} of ${pages.length}`;
  $("next").textContent = i < pages.length - 1 ? "Next ›" : "Close";
  $("back").style.visibility = i ? "visible" : "hidden";
}
function paginate() {
  const box = $("message");
  pages = [""];
  $("count").textContent = "1 of 9";
  for (const part of CARD.message.split(/(?<=[.!?❤️]\s)|(?<=\n)/)) {
    const last = pages.length - 1;
    box.textContent = (pages[last] + part).trim();
    if (box.scrollHeight > box.clientHeight + 1 && pages[last]) pages.push(part);
    else pages[last] += part;
  }
  show(Math.min(page, pages.length - 1));
}
$("back").addEventListener("click", e => { e.stopPropagation(); show(page - 1); });
document.fonts.ready.then(paginate);
addEventListener("resize", paginate);

// try to play on open; if blocked, play on the first tap
audio.play().then(() => musicStarted = true).catch(() => {});
document.addEventListener("click", () => { if (!musicStarted) playMusic(); });
