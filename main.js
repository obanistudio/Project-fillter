window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    // If user scrolls more than 50px, make navbar smaller
    if (window.scrollY > 50) {
        navbar.style.padding = '1rem 8%';
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
        navbar.style.padding = '1.5rem 8%';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Optional: Console log to verify links work
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Navigating to: " + link.getAttribute('href'));
    });
});

