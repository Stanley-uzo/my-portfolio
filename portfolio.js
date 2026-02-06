/* Typing Effect */
const text = [
  "Software Developer",
  "Computer Science Graduate",
  "Frontend Web Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
  if (count === text.length) count = 0;

  currentText = text[count];
  letter = currentText.slice(0, ++index);

  document.querySelector(".typing").textContent = letter;

  if (letter.length === currentText.length) {
    setTimeout(() => index = 0, 1500);
    count++;
  }

  setTimeout(type, 120);
})();

/* Scroll Fade */
const faders = document.querySelectorAll('.fade');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

faders.forEach(fade => observer.observe(fade));


