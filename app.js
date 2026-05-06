// Aspetta che il DOM sia completamente caricato
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Gestione della Navbar Fluttuante allo scroll
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Registra ScrollTrigger per le animazioni allo scroll
    gsap.registerPlugin(ScrollTrigger);

    // 2. HERO REVEAL: Coreografia d'ingresso (Bouncy Staggered)
    const heroTl = gsap.timeline();
    
    // Il titolo salta fuori a pezzi (se volessimo dividere le parole), qui lo facciamo con le linee
    heroTl.from(".hero-title", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.7)" // Effetto molto bouncy/elastico
    })
    .from(".hero-subtitle", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.8")
    .from(".hero-cta .btn", {
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(2)" // Rimbalzo marcato sul bottone
    }, "-=0.6")
    .from(".smartphone-mockup", {
        x: 100,
        y: 50,
        rotation: 15,
        opacity: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.6)" // Entrata elastica del telefono
    }, "-=1");

    // 3. PARALLAX BACKGROUND: Le icone si muovono a velocità diverse durante lo scroll
    gsap.to(".p-1", {
        y: 200,
        rotation: 120,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5
        }
    });

    gsap.to(".p-2", {
        y: -150,
        rotation: -90,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 2
        }
    });

    gsap.to(".p-3", {
        y: 300,
        x: -100,
        rotation: 360,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 1
        }
    });

    gsap.to(".p-4", {
        y: 250,
        rotation: 90,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 2.5
        }
    });

    // 4. APP FEATURES REVEAL
    gsap.from(".feature-card", {
        scrollTrigger: {
            trigger: ".features",
            start: "top 75%", // Parte quando l'inizio della sezione tocca il 75% della viewport
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2, // Appaiono una dopo l'altra
        ease: "back.out(1.5)"
    });

    // 5. TEASER CARDS (Simulazione effetto pop dello swipe)
    const teaserTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".teaser",
            start: "top 60%"
        }
    });

    teaserTl.from(".teaser-text h2, .teaser-text p", {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    })
    .from(".card-back", {
        x: 100,
        opacity: 0,
        rotation: 20,
        duration: 0.8,
        ease: "back.out(1.2)"
    }, "-=0.4")
    .from(".card-front", {
        x: -100,
        opacity: 0,
        rotation: -20,
        duration: 0.8,
        ease: "back.out(1.5)"
    }, "-=0.6")
    .from(".btn-circle", {
        y: 30,
        opacity: 0,
        scale: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(3)"
    }, "-=0.3");

    // 6. BOTTOM CTA REVEAL
    gsap.from(".cta-content", {
        scrollTrigger: {
            trigger: ".bottom-cta",
            start: "top 80%"
        },
        scale: 0.9,
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "elastic.out(1, 0.75)"
    });

});