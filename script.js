
// ===================================
// NETWORK SECURITY E-PORTFOLIO
// JavaScript Interactions
// ===================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. Scroll reveal animation
    const sections = document.querySelectorAll("section");

    sections.forEach(section => {
        section.classList.add("reveal");
    });

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    sections.forEach(section => {
        observer.observe(section);
    });

    // 2. Highlight active navigation link
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });

    // 3. Console welcome message
    console.log(
        "Welcome to the Network Security Engineer E-Portfolio!"
    );

});
