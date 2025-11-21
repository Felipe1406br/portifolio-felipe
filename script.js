const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Fechar o menu ao clicar em um link (UX importante no mobile)
document.querySelectorAll('.nav-list li a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});