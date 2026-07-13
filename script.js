// ================================================================
// ELECTRONIC GAMES — SCRIPT
// This file adds the FUN stuff: click the console → confetti! 🎉
// Every line has a comment explaining what it does.
// ================================================================

// First, find the console picture on the page (it has id="console-art").
const consoleArt = document.getElementById("console-art");

// These are the confetti colors. Add your own hex codes if you want!
const confettiColors = ["#e60012", "#ff7b00", "#ffffff", "#c9c9d1", "#1a1a1f"];

// This function makes ONE piece of confetti at a spot on the screen.
function makeConfettiPiece(x, y) {
  // Create a brand-new empty <div> element (an invisible box).
  const piece = document.createElement("div");

  // Give it the "confetti-piece" style from style.css (size + falling animation).
  piece.className = "confetti-piece";

  // Pick a random color from our list.
  // Math.random() gives a number between 0 and 1, and we use it to pick an index.
  piece.style.backgroundColor =
    confettiColors[Math.floor(Math.random() * confettiColors.length)];

  // Place it near where the click happened, spread out a little randomly.
  piece.style.left = x + (Math.random() * 200 - 100) + "px";
  piece.style.top = y + (Math.random() * 60 - 30) + "px";

  // Add the piece to the page so we can see it!
  document.body.appendChild(piece);

  // After 1.5 seconds (when the falling animation is done), clean it up.
  setTimeout(() => piece.remove(), 1500);
}

// When someone CLICKS the console, run this code:
consoleArt.addEventListener("click", (event) => {
  // Make 30 confetti pieces around where the mouse clicked. 🎊
  for (let i = 0; i < 30; i++) {
    makeConfettiPiece(event.clientX, event.clientY);
  }

  // Also give the console a quick extra-big "pop" for 0.15 seconds.
  consoleArt.style.transform = "scale(1.25)";
  setTimeout(() => (consoleArt.style.transform = ""), 150);
});
