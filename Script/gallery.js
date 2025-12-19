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

