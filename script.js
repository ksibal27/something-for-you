
// const openingScreen = document.getElementById("opening-screen");
// const readingScreen = document.getElementById("reading-screen");

// const readButton = document.getElementById("read-button");
// const backButton = document.getElementById("back-button");

// readButton.addEventListener("click", () => {
//   openingScreen.classList.add("hidden");
//   readingScreen.classList.remove("hidden");

//   window.scrollTo({
//     top: 0,
//     behavior: "smooth"
//   });
// });

// backButton.addEventListener("click", () => {
//   readingScreen.classList.add("hidden");
//   openingScreen.classList.remove("hidden");

//   window.scrollTo({
//     top: 0,
//     behavior: "smooth"
//   });
// });


// // dark mode stuff

// const themeToggle = document.getElementById("theme-toggle");

// themeToggle.addEventListener("click", () => {
//   document.body.classList.toggle("dark-mode");

//   const isDark = document.body.classList.contains("dark-mode");

//   themeToggle.textContent = isDark ? "☀" : "☾";

//   themeToggle.setAttribute(
//     "aria-label",
//     isDark ? "Switch to light mode" : "Switch to dark mode"
//   );
// });








const openingScreen = document.getElementById("opening-screen");
const readingScreen = document.getElementById("reading-screen");

const readButton = document.getElementById("read-button");
const backButton = document.getElementById("back-button");
const themeToggle = document.getElementById("theme-toggle");

const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");

// Open reading screen
readButton.addEventListener("click", () => {
  openingScreen.classList.add("hidden");
  readingScreen.classList.remove("hidden");

  document.body.classList.add("reading-mode");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Return to opening screen
backButton.addEventListener("click", () => {
  readingScreen.classList.add("hidden");
  openingScreen.classList.remove("hidden");

  document.body.classList.remove("reading-mode");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Switch themes
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";

  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
});
