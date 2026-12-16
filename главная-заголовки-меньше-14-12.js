(() => {
  const headings = [...document.querySelectorAll('.page-main h1, .page-main h2, .page-main h3, .page-main h4, .page-main h5, .page-main h6')];
  function resizeHeadings() {
    headings.forEach(heading => heading.style.removeProperty('font-size'));
    const sizes = headings.map(heading => parseFloat(getComputedStyle(heading).fontSize));
    headings.forEach((heading, i) => heading.style.setProperty('font-size', `${sizes[i] - 4}px`, 'important'));
  }
  resizeHeadings();
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeHeadings, 100);
  });
})();
