document.querySelectorAll('.ring-gallery').forEach(gallery => {
  let dragging = false;
  let startingPosition = 0;
  let rotation = 0;
  const track = gallery.querySelector('.ring-gallery__track');
  const setWidth = window.themeUtility.debounce(50, false, () => gallery.style.setProperty('--diameter', `${gallery.clientWidth}px`));
  const slides = track.querySelectorAll('.ring-gallery__slide');
  const turn = 360 / slides.length;
  const setRotation = change => {
    rotation += change;
    track.style.setProperty('--rotation', `${rotation}deg`);
    const currentIndex = Math.floor((rotation / 360) * slides.length % slides.length);
    slides.forEach((slide, index) => {
      slide.dataset.current = currentIndex === index;
    });
  };
  setWidth();
  window.addEventListener('resize', setWidth, { passive: true });
  gallery.addEventListener('mousedown', (event) => {
    dragging = true;
    startingPosition = event.clientX;
  });
  document.addEventListener('mouseup', () => dragging = false);
  document.addEventListener('mousemove', (event) => {
    if (dragging) {
      const newPosition = startingPosition - event.clientX;
      setRotation(newPosition / window.innerWidth * 10);
    }
  });
  gallery.addEventListener('keyup', event => {
    if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      setRotation(event.key === 'ArrowLeft' ? -turn : turn);
    }
  });

  // Add touch event handlers
  gallery.addEventListener('touchstart', (event) => {
    dragging = true;
    startingPosition = event.touches[0].clientX;
  }, { passive: true });

  document.addEventListener('touchend', () => dragging = false);

  document.addEventListener('touchmove', (event) => {
    if (dragging) {
      const newPosition = startingPosition - event.touches[0].clientX;
      setRotation(newPosition / window.innerWidth * 75);
      startingPosition = event.touches[0].clientX;
    }
  }, { passive: true });
});
