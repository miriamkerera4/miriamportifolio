
// Simple English-French translation
const translateBtn = document.getElementById("translateBtn");
const heroText = document.querySelector(".hero p");
const heroTitle = document.querySelector(".hero h2");

let isFrench = false;

translateBtn.addEventListener("click", () => {
  if (!isFrench) {
    heroTitle.innerHTML = "Créer une industrie du transport sûre et professionnelle pour nos <span class='highlight'>filles</span>";
    heroText.innerText = "À l'initiative Flone, nous avons pour mission de révolutionner l'industrie du transport public en Afrique...";
    translateBtn.innerText = "English";
    isFrench = true;
  } else {
    heroTitle.innerHTML = "Creating A Safe & Professional Transport Industry For Our <span class='highlight'>Girls</span>";
    heroText.innerText = "At Flone Initiative, we’re on a mission to revolutionize the public transport industry in Africa...";
    translateBtn.innerText = "Translate";
    isFrench = false;
  }
});



// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

let isOpen = false;

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
  isOpen = !isOpen;

  if (isOpen) {
    menuToggle.innerHTML = "&times;"; // X symbol
    menuToggle.style.fontSize = "2rem";
    menuToggle.style.color = "red";
  } else {
    menuToggle.innerHTML = `
      <span class="bar"></span>
      <span class="bar"></span>
      <span class="bar"></span>
    `;
  }
});
