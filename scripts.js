const container = document.querySelector('.container');

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = `${anime.random(5, 95)}vw`;
  heart.style.top = `${anime.random(10, 90)}vh`;
  heart.style.opacity = 0;
  heart.style.width = `${anime.random(24, 50)}px`;
  heart.style.height = `${anime.random(24, 50)}px`;
  heart.style.transform = `rotate(45deg) scale(${anime.random(0.6, 1.1)})`;
  container.appendChild(heart);
  return heart;
}

function animateHearts() {
  const hearts = document.querySelectorAll('.heart');

  anime({
    targets: hearts,
    translateX() {
      return anime.random(-150, 150);
    },
    translateY() {
      return anime.random(-120, 120);
    },
    rotate() {
      return anime.random(-45, 45);
    },
    scale() {
      return anime.random(0.75, 1.25);
    },
    opacity: [0, 1],
    duration: anime.random(2000, 3200),
    easing: 'easeInOutQuad',
    delay: anime.stagger(50),
    complete: () => {
      hearts.forEach((heart) => {
        heart.remove();
      });
      initHearts();
    }
  });
}

function initHearts() {
  for (let i = 0; i < 100; i += 1) {
    createHeart();
  }
  animateHearts();
}

initHearts();
