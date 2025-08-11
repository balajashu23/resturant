// Menu Toggle for Mobile View
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
  navbar.classList.toggle('active');
};

// Close menu when scrolling
window.onscroll = () => {
  navbar.classList.remove('active');
};
