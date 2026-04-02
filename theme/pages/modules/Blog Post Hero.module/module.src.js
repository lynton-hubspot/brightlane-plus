const hero = document.querySelector('.hero-blog-post');
const article = hero.closest('.blog-post');
const media = hero.querySelector('.hero-blog-post__media img');

if (media) {
  const setMediaHeight = () => {
    const heroStyles = getComputedStyle(hero);
    article.style.setProperty('--featured-image-height', `${media.clientHeight + parseFloat(heroStyles.paddingBottom || 0)}px`);
  }

  window.themeUtility.multiEventListener([
    {
      element: window,
      events: ['none', 'resize']
    },
    {
      element: media,
      events: ['load']
    }
  ], setMediaHeight);
}
