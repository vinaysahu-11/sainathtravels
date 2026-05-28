// script.js - Responsive hamburger menu and mobile transition handler

document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const hamTop = document.getElementById('ham-top');
    const hamMiddle = document.getElementById('ham-middle');
    const hamBottom = document.getElementById('ham-bottom');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('translate-y-0');
            if (isOpen) {
                // Close menu
                mobileMenu.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
                mobileMenu.classList.remove('translate-y-0', 'opacity-100');
                hamTop?.classList.remove('rotate-45', 'translate-y-[8px]');
                hamMiddle?.classList.remove('opacity-0');
                hamBottom?.classList.remove('-rotate-45', '-translate-y-[8px]');
            } else {
                // Open menu
                mobileMenu.classList.remove('-translate-y-full', 'opacity-0', 'pointer-events-none');
                mobileMenu.classList.add('translate-y-0', 'opacity-100');
                hamTop?.classList.add('rotate-45', 'translate-y-[8px]');
                hamMiddle?.classList.add('opacity-0');
                hamBottom?.classList.add('-rotate-45', '-translate-y-[8px]');
            }
        });

        // Close menu when clicking any nav link
        const navLinks = mobileMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
                mobileMenu.classList.remove('translate-y-0', 'opacity-100');
                hamTop?.classList.remove('rotate-45', 'translate-y-[8px]');
                hamMiddle?.classList.remove('opacity-0');
                hamBottom?.classList.remove('-rotate-45', '-translate-y-[8px]');
            });
        });
    }
});
