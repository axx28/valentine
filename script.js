// ===============================
// GRAB ELEMENTS
// ===============================

// Buttons
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const gift1Btn = document.getElementById("gift1-btn");
const gift2Btn = document.getElementById("gift2-btn");

// Screens
const questionScreen = document.getElementById("question-screen");
const giftScreen = document.getElementById("gift-screen");
const clueScreen = document.getElementById("clue-screen");

// Text areas
const responseText = document.getElementById("response-text");
const clueText = document.getElementById("clue-text");


// ===============================
// NO BUTTON LOGIC
// ===============================

const messages = ["Think again", "C’mon…", "Last chance"];
let noCount = 0;

noBtn.addEventListener("click", () => {
  // Update message
  if (noCount < messages.length) {
    responseText.textContent = messages[noCount];
  } else {
    responseText.textContent = messages[messages.length - 1];
  }

  // Grow YES button
  const scale = 1 + noCount * 0.4;
  yesBtn.style.transform = `scale(${scale})`;

  noCount++;
});


// ===============================
// YES BUTTON LOGIC
// ===============================

yesBtn.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  giftScreen.classList.remove("hidden");
});


// ===============================
// CLUES (CRYPTIC)
// ===============================

const clues = {
  gift1: `Something that stays close,
noticed only when you move.
It doesn’t ask for attention,
yet it follows every step.
You’ll understand this later.`,

  gift2: `What’s valuable is not given directly.
It hides inside something ordinary,
waiting patiently to be discovered.
What you find is yours alone.
You’ll understand this later.`
};


// ===============================
// GIFT BUTTON LOGIC
// ===============================

gift1Btn.addEventListener("click", () => {
  giftScreen.classList.add("hidden");
  clueScreen.classList.remove("hidden");
  clueText.textContent = clues.gift1;
});

gift2Btn.addEventListener("click", () => {
  giftScreen.classList.add("hidden");
  clueScreen.classList.remove("hidden");
  clueText.textContent = clues.gift2;
});
