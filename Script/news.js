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



const circles = document.querySelectorAll(".page-circle");
const contents = document.querySelectorAll(".page-content");

circles.forEach(circle => {
    circle.addEventListener("click", () => {

        // Remove active class from all circles
        circles.forEach(c => c.classList.remove("active"));

        // Add active to clicked circle
        circle.classList.add("active");

        // Hide all content
        contents.forEach(content => content.style.display = "none");

        // Show selected content
        const target = circle.getAttribute("data-target");
        document.getElementById(target).style.display = "block";
    });
});
