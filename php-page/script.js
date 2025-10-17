const hamburgerMenu = document.getElementById('hamburger-menu');
const navbar = document.querySelector('nav');

hamburgerMenu.addEventListener('click', () => {
    navbar.classList.toggle('active');
});
