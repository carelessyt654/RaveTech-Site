document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll('.projects-button');

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.1
  });

  buttons.forEach(button => {
    observer.observe(button);
  });
});
