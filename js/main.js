// main.js - Inicialización y lógica de UI

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Inicializar AOS (Animate On Scroll)
    // Se usa un offset pequeño y animaciones 'once' para un efecto más limpio
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 50
    });

    // 2. Navbar Transparente a Sólido en Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // Cuando bajamos, el fondo se hace menos transparente
            navbar.style.background = 'rgba(6, 11, 26, 0.98)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
            navbar.style.padding = '10px 0';
        } else {
            // Arriba del todo, más transparente
            navbar.style.background = 'rgba(6, 11, 26, 0.9)';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '15px 0';
        }
    });

    // 3. Menú Móvil (Toggle básico)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            // En una app real de producción cambiaríamos clases de CSS
            // Aquí lo hacemos con un toggle simple de estilo para evitar crear mucho código extra
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(6, 11, 26, 0.98)';
                navLinks.style.padding = '20px 0';
                navLinks.style.borderBottom = '2px solid var(--orange-accent)';
            }
        });
    }

    // Cerrar menú al hacer clic en enlace (móvil)
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        });
    });
});
