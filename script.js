// Mobile Navigation
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.navbar ul');

// Create Menu Button
const menuButton = document.createElement('button');
menuButton.className = 'menu-btn';
menuButton.innerHTML = '☰';

navbar.insertBefore(menuButton, navLinks);

// Toggle Mobile Menu
menuButton.addEventListener('click', function () {
navLinks.classList.toggle('active');
});

// Close Menu After Clicking a Link
document.querySelectorAll('.navbar ul li a').forEach(function (link) {
link.addEventListener('click', function () {
navLinks.classList.remove('active');
});
});

// Scroll Animation
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver(function (entries) {
entries.forEach(function (entry) {
if (entry.isIntersecting) {
entry.target.classList.add('show');
}
});
}, {
threshold: 0.15
});

sections.forEach(function (section) {
observer.observe(section);
});

// Current Year in Footer
document.querySelector('footer p').innerHTML =
"© ${new Date().getFullYear()} Sejal Mishra. All Rights Reserved.";