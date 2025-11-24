const ctaButton = document.getElementById("cta-button");
const ctaMessage = document.getElementById("cta-message");
const yearSpan = document.getElementById("year");
const themeSwitch = document.getElementById("theme-switch");

const updates = [
  "Currently advising multi-domain acquisition programs at Tawazun Council.",
  "Leading mission simulations across missiles, aircraft, radars, and naval assets.",
  "Exploring AI-in-Engineering certification pathways to accelerate digital defense twins.",
];

let updateIndex = 0;

const applyTheme = (isDark) => {
  document.body.classList.toggle("dark-mode", isDark);
  if (themeSwitch) {
    themeSwitch.checked = isDark;
    themeSwitch.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
};

const storedThemePreference = localStorage.getItem("preferred-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialDarkMode =
  storedThemePreference === "dark" ||
  (!storedThemePreference && prefersDark);

applyTheme(initialDarkMode);

ctaButton?.addEventListener("click", () => {
  ctaMessage.textContent = updates[updateIndex];
  updateIndex = (updateIndex + 1) % updates.length;
});

themeSwitch?.addEventListener("change", (event) => {
  const isDark = event.target.checked;
  applyTheme(isDark);
  localStorage.setItem("preferred-theme", isDark ? "dark" : "light");
});

yearSpan.textContent = new Date().getFullYear();

