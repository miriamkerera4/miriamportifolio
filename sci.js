
/* ===== Mobile Drawer ===== */
const menuBtn   = document.getElementById('menuToggle');
const navLinks  = document.getElementById('primaryNav');
const backdrop  = document.getElementById('backdrop');

function setMenu(open){
  menuBtn.setAttribute('aria-expanded', String(open));
  navLinks.classList.toggle('open', open);
  backdrop.hidden = !open;
  document.body.classList.toggle('no-scroll', open);
}

menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
backdrop.addEventListener('click', () => setMenu(false));
window.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
/* Close if resized to desktop */
window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });

/* ===== Translate EN/FR ===== */
const translateBtn = document.getElementById('translateBtn');
const heroTitle = document.getElementById('heroTitle');
const heroContent = document.getElementById('heroContent');
const heroBody  = document.getElementById('heroBody');

let french = false;
translateBtn.addEventListener('click', () => {
  french = !french;
  if (french){
    heroTitle.innerHTML = `Créer une industrie du  `;
    heroContent.innerHTML = `transport sûre et professionnelle pour nos <span class="accent">filles</span>`;
    heroBody.textContent = `À Flone Initiative, notre mission est de révolutionner le transport public en Afrique — pour le rendre pratique et surtout plus sûr pour toutes et tous, en particulier les femmes, les professionnel·le·s et les personnes en situation de handicap. Présent·e·s au Kenya, en Ouganda et au Rwanda, nous œuvrons pour l’égalité et l’inclusion dans tout le secteur.`;
    translateBtn.textContent = 'English';
  } else {
    heroTitle.innerHTML = `Creating A Safe &amp; `;
    heroContent.innerHTML = `Professional Transport Industry For Our <span class="accent">girls</span>`;
    heroBody.textContent = `At Flone Initiative, we’re on a mission to revolutionize the public transport industry in Africa, making it not only convenient but safer for everyone, especially women commuters, professionals, and persons with disabilities. With operations spanning Kenya, Uganda, and Rwanda, we’re dedicated to fostering gender equity and inclusion within the transport sector.`;
    translateBtn.textContent = 'Translate';
  }
});

/* (Optional) You can also translate other elements by data-i18n if needed. */



/* Scroll animation (fade-in)*/
    const cards = document.querySelectorAll('.card');
    const revealOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;
      cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
          card.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
