document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector('.projects-button');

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

  if (button) {
    observer.observe(button);
  }
});

