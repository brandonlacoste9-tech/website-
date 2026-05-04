/**
 * Portfolio Interactivity
 * Reveal animations and smooth interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Internationalization (i18n)
    const translations = {
        en: {
            nav_services: "Services", nav_work: "Work", nav_process: "Process", nav_contact: "Get in Touch",
            hero_title: "Engineering", hero_subtitle: "Leveraging advanced AI to architect high-performance digital ecosystems. From high-converting landing pages to scalable enterprise MVPs.",
            hero_cta: "Start a Project",
            expertise_title: "Expertise",
            exp_web_title: "Custom Websites", exp_web_desc: "Clean, modern, and high-performance websites built to tell your story and convert visitors into customers.",
            exp_lp_title: "Landing Pages", exp_lp_desc: "High-converting landing pages optimized for speed and user experience to maximize your marketing ROI.",
            exp_mvp_title: "MVP Development", exp_mvp_desc: "Taking your idea from concept to launch with scalable architecture and rapid development cycles.",
            exp_mob_title: "Mobile-First Design", exp_mob_desc: "Ensuring your digital presence looks stunning and functions perfectly on every device, from phone to desktop.",
            exp_ecom_title: "E-commerce Solutions", exp_ecom_desc: "Building secure, scalable online stores that provide seamless shopping experiences and drive sales.",
            exp_seo_title: "SEO & Performance", exp_seo_desc: "Optimizing every line of code for search engines and lightning-fast load speeds to keep users engaged.",
            stack_title: "The Stack",
            work_title: "Recent Work",
            work1_desc: "Premium online shopping experience",
            work2_desc: "Real-time SaaS monitoring dashboard",
            work3_desc: "High-converting app landing page",
            work4_desc: "Dynamic creative agency portfolio",
            process_title: "The Process",
            proc_1_title: "Discovery", proc_1_desc: "We start by diving deep into your vision, goals, and target audience to build a rock-solid foundation.",
            proc_2_title: "Strategy", proc_2_desc: "Our AI-powered systems architect the most efficient path to market, ensuring scalability and performance.",
            proc_3_title: "Execution", proc_3_desc: "Antigravity takes the lead, generating precision code and stunning visuals in record-breaking time.",
            proc_4_title: "Launch", proc_4_desc: "We deploy your digital asset to the world, optimized for conversion and ready to scale infinitely.",
            adv_title: "Powered by", adv_subtitle: "We don't just build websites; we engineer them using Antigravity, the world's most advanced AI coding assistant. This allows us to:",
            adv_1_bold: "Unmatched Speed:", adv_1_text: "Go from concept to deployment in days, not weeks.",
            adv_2_bold: "Zero-Defect Code:", adv_2_text: "AI-powered auditing ensures your site is bug-free and secure.",
            adv_3_bold: "Infinite Iteration:", adv_3_text: "We pivot and refine your product at the speed of thought.",
            contact_title: "Ready to build something", contact_gradient: "iconic?",
            contact_subtitle: "Fill in your project details or reach out directly at",
            success_title: "Message Sent!", success_subtitle: "We've received your inquiry and will get back to you within 24 hours.",
            contact_btn: "Send Inquiry",
            placeholder_name: "Your Name", placeholder_email: "Your Email", placeholder_project: "Tell us about your project",
            phrases: ["Digital Excellence.", "Modern Scalability.", "Intelligent Design.", "A.I. Innovation."]
        },
        fr: {
            nav_services: "Services", nav_work: "Travaux", nav_process: "Processus", nav_contact: "Contact",
            hero_title: "Ingénierie", hero_subtitle: "Exploiter l'IA avancée pour architecturer des écosystèmes numériques de haute performance. Des pages de destination à fort taux de conversion aux MVPs d'entreprise évolutifs.",
            hero_cta: "Démarrer un projet",
            expertise_title: "Expertise",
            exp_web_title: "Sites Web sur mesure", exp_web_desc: "Des sites web propres, modernes et performants, conçus pour raconter votre histoire et convertir les visiteurs en clients.",
            exp_lp_title: "Pages de destination", exp_lp_desc: "Des pages de destination à fort taux de conversion optimisées pour la vitesse et l'expérience utilisateur.",
            exp_mvp_title: "Développement de MVP", exp_mvp_desc: "Faire passer votre idée du concept au lancement avec une architecture évolutive et des cycles de développement rapides.",
            exp_mob_title: "Design Mobile-First", exp_mob_desc: "S'assurer que votre présence numérique est superbe et fonctionne parfaitement sur tous les appareils.",
            exp_ecom_title: "Solutions E-commerce", exp_ecom_desc: "Construire des boutiques en ligne sécurisées et évolutives offrant des expériences d'achat fluides.",
            exp_seo_title: "SEO et Performance", exp_seo_desc: "Optimiser chaque ligne de code pour les moteurs de recherche et des vitesses de chargement ultra-rapides.",
            stack_title: "La Pile",
            work_title: "Travaux Récents",
            work1_desc: "Expérience d'achat en ligne premium",
            work2_desc: "Tableau de bord de suivi SaaS en temps réel",
            work3_desc: "Page de destination d'application mobile",
            work4_desc: "Portfolio d'agence créative dynamique",
            process_title: "Le Processus",
            proc_1_title: "Découverte", proc_1_desc: "Nous commençons par plonger dans votre vision et vos objectifs pour construire une base solide.",
            proc_2_title: "Stratégie", proc_2_desc: "Nos systèmes IA architecturent le chemin le plus efficace vers le marché, assurant performance et scalabilité.",
            proc_3_title: "Exécution", proc_3_desc: "Antigravity prend les devants, générant du code de précision et des visuels époustouflants en un temps record.",
            proc_4_title: "Lancement", proc_4_desc: "Nous déployons votre actif numérique, optimisé pour la conversion et prêt à évoluer à l'infini.",
            adv_title: "Propulsé par", adv_subtitle: "Nous ne nous contentons pas de construire des sites ; nous les concevons avec Antigravity, l'assistant IA le plus avancé au monde.",
            adv_1_bold: "Vitesse inégalée :", adv_1_text: "Passez du concept au déploiement en quelques jours, pas en semaines.",
            adv_2_bold: "Code zéro défaut :", adv_2_text: "L'audit alimenté par l'IA garantit que votre site est sécurisé et sans bug.",
            adv_3_bold: "Itération infinie :", adv_3_text: "Nous pivotons et affinons votre produit à la vitesse de la pensée.",
            contact_title: "Prêt à construire quelque chose", contact_gradient: "d'iconique ?",
            contact_subtitle: "Remplissez vos informations ou contactez-nous directement à",
            success_title: "Message envoyé !", success_subtitle: "Nous avons reçu votre demande et vous répondrons dans les 24 heures.",
            contact_btn: "Envoyer la demande",
            placeholder_name: "Votre Nom", placeholder_email: "Votre Email", placeholder_project: "Parlez-nous de votre projet",
            phrases: ["Excellence Numérique.", "Évolutivité Moderne.", "Design Intelligent.", "Innovation I.A."]
        }
    };

    let currentLang = 'en';
    const langToggle = document.getElementById('lang-toggle');

    function updateLanguage(lang) {
        currentLang = lang;
        langToggle.textContent = lang === 'en' ? 'FR' : 'EN';
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Update typewriter phrases
        if (typeof restartTypewriter === 'function') {
            restartTypewriter(translations[lang].phrases);
        }
    }

    langToggle.addEventListener('click', () => {
        const nextLang = currentLang === 'en' ? 'fr' : 'en';
        updateLanguage(nextLang);
    });
    
    // Particle Background System
    const canvas = document.createElement('canvas');
    canvas.id = 'particles';
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 80;

    function initParticles() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 1 - 0.5,
                speedY: Math.random() * 1 - 0.5,
                opacity: Math.random() * 0.5 + 0.1
            });
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(112, 0, 255, ${p.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', initParticles);
    initParticles();
    animateParticles();

    // Custom Cursor Movement
    const cursor = document.querySelector('.cursor');
    const heroImg = document.querySelector('#hero-img');

    document.addEventListener('mousemove', (e) => {
        // Cursor
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        // Hero 3D Tilt
        if (heroImg) {
            const x = (window.innerWidth / 2 - e.pageX) / 25;
            const y = (window.innerHeight / 2 - e.pageY) / 25;
            heroImg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
        }
    });

    // Typewriter Effect
    const typewriterElement = document.getElementById('typewriter');
    let phrases = translations[currentLang].phrases;
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typewriterTimeout;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 75 : 150;

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 3000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 1000;
        }

        typewriterTimeout = setTimeout(type, typeSpeed);
    }

    window.restartTypewriter = (newPhrases) => {
        clearTimeout(typewriterTimeout);
        phrases = newPhrases;
        phraseIndex = 0;
        charIndex = 0;
        isDeleting = false;
        type();
    };

    if (typewriterElement) type();
    
    // Scroll Progress Logic
    const progressBar = document.querySelector('#scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    // Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.btn-primary');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const position = btn.getBoundingClientRect();
            // Use clientX/Y to match getBoundingClientRect viewport coordinates
            const x = e.clientX - (position.left + position.width / 2);
            const y = e.clientY - (position.top + position.height / 2);
            
            // Reduced intensity to 0.15 for better usability
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });
        
        btn.addEventListener('mouseout', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // Back to Top Logic
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            // If the action is mailto:, we don't want to prevent default 
            // unless we are using a real API. 
            // For now, let's simulate the 'Success' state for the WOW factor.
            
            if (contactForm.action.includes('mailto:')) {
                // Let the browser handle mailto, then show success
                setTimeout(() => {
                    contactForm.style.display = 'none';
                    contactSuccess.style.display = 'block';
                }, 1000);
            } else {
                // Real AJAX submission (e.g. Formspree)
                e.preventDefault();
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    contactForm.style.display = 'none';
                    contactSuccess.style.display = 'block';
                } else {
                    alert('Oops! There was a problem submitting your form.');
                }
            }
        });
    }

    // Reveal on Scroll Logic
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Navbar transparency effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '1rem 0';
            nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            nav.style.padding = '1.5rem 0';
            nav.style.boxShadow = 'none';
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
