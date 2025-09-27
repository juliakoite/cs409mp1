/* Your JS here. */
console.log('Hello World!');
/* Your JS here. */
const carousel = document.querySelector('.carousel');
const lbutton = document.querySelector('.arrow.left');
const rbutton = document.querySelector('.arrow.right');

lbutton.addEventListener('click', () => {
    carousel.scrollBy ({
        left: -carousel.clientWidth,
        behavior: 'smooth'
    });
});


rbutton.addEventListener('click', () => {
    carousel.scrollBy ({
        left: carousel.clientWidth,
        behavior: 'smooth'
    });
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY>10) {
        navbar.classList.add('scrolled');

    } else {
        navbar.classList.remove('scrolled');
    }
})

console.log('Hello World!')
