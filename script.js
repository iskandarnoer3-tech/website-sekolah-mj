document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Fungsi untuk mengubah tampilan menu di mobile
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Fungsi sederhana untuk menutup menu saat link diklik (di mobile)
    document.querySelectorAll('.nav-menu ul li a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
            }
        });
    });
});