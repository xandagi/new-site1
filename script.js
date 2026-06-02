document.addEventListener('DOMContentLoaded', () => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Refresh ScrollTrigger on load and resize
    window.addEventListener('load', () => {
        ScrollTrigger.refresh();
    });
    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // Framework Card Interaction
    const frameworkCards = document.querySelectorAll('.framework-card');
    frameworkCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            frameworkCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });

    // --- GSAP ANIMATIONS ---

    // 1. Hero Section Animations (Enhanced)
    // We remove the CSS animation classes dynamically to let GSAP handle it if needed,
    // but since CSS is already doing a fine job on load, we can add a parallax effect to the hero background
    gsap.to('.hero-bg', {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // 2. Section Headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: header,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // 3. Trust Markers (Staggered fade up)
    gsap.from('.trust-item', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
            trigger: ".trust-markers",
            start: "top 90%",
            toggleActions: "play none none reverse"
        }
    });

    // 4. Framework Cards (Staggered scale & flip)
    gsap.from('.framework-card', {
        scale: 0.8,
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.5)",
        scrollTrigger: {
            trigger: ".framework-grid",
            start: "top 85%",
            toggleActions: "play none none reverse"
        }
    });

    // 5. Transformation Rows (Slide in from sides)
    gsap.utils.toArray('.transform-row').forEach(row => {
        const problem = row.querySelector('.problem');
        const arrow = row.querySelector('.arrow');
        const solution = row.querySelector('.solution');

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: row,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        tl.from(problem, { x: -50, opacity: 0, duration: 0.6 })
          .from(arrow, { scale: 0, rotation: -90, opacity: 0, duration: 0.4 }, "-=0.2")
          .from(solution, { x: 50, opacity: 0, duration: 0.6 }, "-=0.2");
    });

    // 6. Services Grid (Staggered fade up)
    gsap.from('.service-card', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: ".services-grid",
            start: "top 90%", // Trigger earlier
            toggleActions: "play none none reverse"
        }
    });

    // 7. NEW: Industries Grid (GSAP Stagger)
    gsap.from('.industry-card', {
        y: 40,
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        stagger: {
            amount: 0.6,
            grid: "auto",
            from: "start"
        },
        ease: "back.out(1.2)",
        scrollTrigger: {
            trigger: ".industries-grid",
            start: "top 90%", // Trigger earlier
            toggleActions: "play none none reverse"
        }
    });

    // 8. NEW: Insights Cards
    gsap.from('.insight-card', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".insights-grid",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });

    // 9. NEW: CTA Box Pulse effect
    gsap.from('.cta-box', {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
            trigger: ".cta",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });
    // 10. Refresh after a short delay to catch dynamic heights
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 1000);
});
