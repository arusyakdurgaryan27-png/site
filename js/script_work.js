document.querySelectorAll('.slider').forEach(slider => {
  const slides = slider.querySelectorAll('.slide');
  const prev = slider.querySelector('.prev');
  const next = slider.querySelector('.next');
  let index = 0;

  function showSlide(i) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[i].classList.add('active');
  }

  next.addEventListener('click', (e) => {
    e.preventDefault();
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  prev.addEventListener('click', (e) => {
    e.preventDefault();
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });
});
function changeImg(id, src) {
  document.getElementById(id).src = src;
}