// Show after scrolling
const button = document.querySelector(".button--to-top");

if (button) {
  var showButton = function() {
    let y = window.scrollY;

    if (y >= 500) {
      button.classList.add('show');
    } else {
      button.classList.remove('show');
    }
  };

  document.addEventListener("scroll", showButton);

  // Scroll to top of page
  const backToTopButton = document.querySelector('.button--to-top');
  const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');

  const scrollOptions = {
    top: 0,
    left: 0,
    behavior: 'smooth'
  };

  const supportsNativeSmoothScroll = 'scrollBehavior' in document.documentElement.style;

  function moveToTop(event) {
    event.preventDefault();

    // Scroll to top.
    supportsNativeSmoothScroll ? window.scrollTo(scrollOptions) : window.scrollTo(scrollOptions.left, scrollOptions.top);

    // Focus the first focusable element.
    focusableElements[0].focus({
      preventScroll: true,
    })
  }

  backToTopButton.addEventListener('click', moveToTop);
}
