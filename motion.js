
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
