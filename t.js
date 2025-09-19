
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



// Scroll animation (fade-in)
    const cardss = document.querySelectorAll('.card');
    const revealOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;
      cardss.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
          card.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);


    
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
  const track = card.querySelector('.screenshot-track');

  card.addEventListener('mouseleave', () => {
    track.style.transition = 'transform 1s ease';
    track.style.transform = 'translateY(0)';

    // Restore smooth scroll speed for next hover
    setTimeout(() => {
      track.style.transition = 'transform 8s linear';
    }, 1000);
  });
});


 const testimonials = [
      {
        text: "Working with Miriam was a breath of fresh air! She not only understood our complex school needs but translated them into a stunning, user-friendly website that has significantly boosted our online presence and lead generation.",
        name: "Caroline",
        role: "School Manager, Two-Giraffes"
      },
      {
        text: "Miriam exceeded our expectations. She transformed our outdated website into a sleek, modern design that has improved client trust and engagement across all our digital platforms.",
        name: "Myles Manzar",
        role: "Marketing Director, Yellow Pages"
      },
      {
        text: "The attention to detail Miriam provided was outstanding. She delivered our project on time, and the website functionality is seamless. We are seeing more client conversions already!",
        name: "Sarah Johnson",
        role: "Founder, GreenLeaf Solutions"
      }
    ];

    const textEl = document.getElementById("testimonial-text");
    const nameEl = document.getElementById("testimonial-name");
    const roleEl = document.getElementById("testimonial-role");
    const dots = document.querySelectorAll(".dot");
    const card = document.querySelector(".testimonial-card");

    let currentIndex = 0;
    let timer;

    function showTestimonial(index) {
      // fade out
      card.classList.remove("fade-in");
      card.classList.add("fade-out");

      setTimeout(() => {
        // update content
        textEl.textContent = testimonials[index].text;
        nameEl.textContent = testimonials[index].name;
        roleEl.textContent = testimonials[index].role;

        // update dots
        document.querySelector(".dot.active").classList.remove("active");
        dots[index].classList.add("active");

        // fade in
        card.classList.remove("fade-out");
        card.classList.add("fade-in");

        currentIndex = index;

        // adjust time based on text length
        let readTime = Math.max(4000, testimonials[index].text.split(" ").length * 400); 
        // ~400ms per word, minimum 4s

        clearTimeout(timer);
        timer = setTimeout(() => {
          let nextIndex = (currentIndex + 1) % testimonials.length;
          showTestimonial(nextIndex);
        }, readTime);
      }, 800); // match fade-out time
    }

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        showTestimonial(i);
      });
    });

    // start
    showTestimonial(0);


    
// Simple form submission alert
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent successfully.");
  this.reset();
});
