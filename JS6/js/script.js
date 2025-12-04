const navMenu = document.querySelector('.nav-menu');
const burger = document.querySelector('.burgerSlider');


document.querySelectorAll('.burger').forEach(burger => {

  burger.addEventListener('click', function () {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
    

  });
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active'); // ← сброс mobile-режима
        burger.classList.remove('active');
    
    }
});