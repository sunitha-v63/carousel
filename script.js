const items = document.querySelectorAll('.carousel-item');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;
let interval;

function showSlide(index) {
  items.forEach((item, i) => {
    item.classList.remove('active');
    dots[i].classList.remove('active');
  });
  items[index].classList.add('active');
  dots[index].classList.add('active');
}
function startCarousel() {
  interval = setInterval(() => {
    currentIndex = (currentIndex + 1) % items.length;
    showSlide(currentIndex);
  }, 3000);
}
items.forEach(item => {
  item.addEventListener('mouseenter', () => clearInterval(interval));
  item.addEventListener('mouseleave', startCarousel);
});
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    currentIndex = parseInt(dot.getAttribute('data-index'));
    showSlide(currentIndex);
  });
});
showSlide(currentIndex);
startCarousel();
