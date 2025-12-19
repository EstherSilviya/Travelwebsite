// Get elements
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const closeBtn = document.getElementById('closeBtn');

// Open menu when hamburger is clicked
hamburger.addEventListener('click', () => {
    menu.style.display = 'flex';
});

// Close menu when '×' is clicked
closeBtn.addEventListener('click', () => {
    menu.style.display = 'none';
});

let slideIndex = 1;
showSlides(slideIndex);

// Next / Previous
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Dot Navigation
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");

  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

// Auto Slide Every 3 Seconds
setInterval(() => {
  plusSlides(1);
}, 3000);
