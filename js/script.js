 
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
  }

  document.querySelectorAll('.info-trigger').forEach(button => {
    button.addEventListener('click', () => {
      const currentItem = button.parentElement;
      document.querySelectorAll('.info-item').forEach(item => {
        if (item !== currentItem) item.classList.remove('active');
      });
      currentItem.classList.toggle('active');
    });
  });

  const track = document.getElementById('carouselTrack');
  const items = document.querySelectorAll('.carousel-item');
  if (track && items.length > 0) {
    let currentIndex = 0;
    const totalItems = items.length;

    function moveCarousel() {
        const itemsVisible = window.innerWidth <= 768 ? 1 : 3;
        const maxIndex = totalItems - itemsVisible;
        currentIndex++;
        if (currentIndex > maxIndex) currentIndex = 0;
        const itemWidth = items[0].getBoundingClientRect().width + 20; 
        track.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    }

    let carouselInterval = setInterval(moveCarousel, 3000);
    track.addEventListener('mouseenter', () => clearInterval(carouselInterval));
    track.addEventListener('mouseleave', () => carouselInterval = setInterval(moveCarousel, 3000));
    window.addEventListener('resize', () => {
        currentIndex = 0;
        track.style.transform = 'translateX(0)';
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");

    const startCounterAnimation = (counter) => {
      const target = +counter.getAttribute("data-target");
      const startTime = performance.now();
      const duration = 2000;

      function updateNumber(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        counter.innerText = Math.floor(progress * target);
        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          counter.innerText = target;
        }
      }
      requestAnimationFrame(updateNumber);
    };

    const elementsToWatch = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-zoom, .reveal-blur, .reveal-flip"
    );

    if (elementsToWatch.length > 0) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target); 
          }
        });
      }, { threshold: 0.05 });

      elementsToWatch.forEach(el => revealObserver.observe(el));
    }

    if (counters.length > 0) {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startCounterAnimation(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      counters.forEach(counter => counterObserver.observe(counter));
    }
  });
  // Controlo de clique nos Cards da Área de Atuação
function toggleCard(card) {
  // Fecha qualquer outro card que esteja aberto para focar apenas no atual
  document.querySelectorAll('.atuacao-card').forEach(c => {
      if (c !== card) c.classList.remove('active');
  });
  
  // Alterna o estado do card clicado (Abre/Fecha)
  card.classList.toggle('active');
}
  