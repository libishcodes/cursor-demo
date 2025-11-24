const ctaButton = document.getElementById("cta-button");
const ctaMessage = document.getElementById("cta-message");
const yearSpan = document.getElementById("year");

const updates = [
  "Currently advising multi-domain acquisition programs at Tawazun Council.",
  "Leading mission simulations across missiles, aircraft, radars, and naval assets.",
  "Exploring AI-in-Engineering certification pathways to accelerate digital defense twins.",
];

let updateIndex = 0;

ctaButton?.addEventListener("click", () => {
  ctaMessage.textContent = updates[updateIndex];
  updateIndex = (updateIndex + 1) % updates.length;
});

yearSpan.textContent = new Date().getFullYear();

