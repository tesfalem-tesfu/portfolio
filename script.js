// 1. Toggle Menu Icon/Navbar for Mobile
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    // Toggles the 'active' class on both the icon and the navbar
    menuIcon.classList.toggle('fa-times'); // Changes the icon (bars to X)
    navbar.classList.toggle('active');     // Shows/hides the navigation links
};

// 2. Remove Menu/Icon when a Navigation Link is Clicked (Smooth User Experience)
let navLinks = document.querySelectorAll('.navbar a');

navLinks.forEach(link => {
    link.onclick = () => {
        // Only run this logic if the navbar is currently active (on mobile)
        if (navbar.classList.contains('active')) {
            menuIcon.classList.remove('fa-times');
            navbar.classList.remove('active');
        }
    };
});

// *Optional Bonus: Smooth Scrolling (Browser built-in method)*
// No complex JS needed if you use CSS and standard anchor tags!
// The HTML links already point to section IDs (e.g., <a href="#about">)
// Add this CSS for a smooth effect:
// html { scroll-behavior: smooth; }