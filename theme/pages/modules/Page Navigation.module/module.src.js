const navBars = document.querySelectorAll('.page-nav');
const wrappers = [];
navBars.forEach(nav => {
  const wrapper = nav.closest('.dnd-section');
  const mobile = nav.querySelector('.hs-input');
  wrapper.classList.add('page-nav-wrapper');
  wrappers.push(wrapper);
  mobile.addEventListener('change', event => {
    if (!event.target.value) return;
    const option = mobile.querySelector(`option[value="${event.target.value}"]`);
    switch (option.dataset.type) {
      case 'anchor':
        const target = document.querySelector(option.value);
        if (target) target.scrollIntoView(true);
        break;
      case 'link':
        if (option.dataset.target) window.open(option.value, option.dataset.target);
        else document.location = option.value;
        break;
    }
  });
});

const setHeight = () => {
  let totalHeight = 0;
  wrappers.forEach(wrapper => {
    wrapper.style.setProperty('--page-nav-offset', `${totalHeight}px`);
    totalHeight += wrapper.offsetHeight;
  });
  document.documentElement.style.setProperty('--page-nav-height', `${totalHeight}px`);
};
window.themeUtility.multiEventListener([
  {
    element: window,
    events: ['resize', 'load', 'none']
  }
], setHeight);
