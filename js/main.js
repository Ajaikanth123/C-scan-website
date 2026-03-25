document.addEventListener('DOMContentLoaded', () => {

    /* --- Preloader --- */
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 300); // Slight delay for aesthetic feel
    });

    /* --- Sticky Navbar --- */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Mobile Menu Toggle --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const hamburgerIcon = document.querySelector('.hamburger i');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            hamburgerIcon.classList.remove('fa-bars');
            hamburgerIcon.classList.add('fa-xmark');
        } else {
            hamburgerIcon.classList.remove('fa-xmark');
            hamburgerIcon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburgerIcon.classList.remove('fa-xmark');
            hamburgerIcon.classList.add('fa-bars');
        });
    });

    /* --- Active Navigation Link on Scroll --- */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a, .footer-col a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });


    /* --- Intersection Observer for Scroll Animations --- */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    
    /* --- Form Submission with WhatsApp Redirect --- */
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values using the new IDs
            const name = document.getElementById('bookingName').value;
            const phone = document.getElementById('bookingPhone').value;
            const service = document.getElementById('bookingService').value;
            const date = document.getElementById('bookingDate').value;
            
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            // Visual feedback
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Redirecting to WhatsApp...';
            btn.style.opacity = '0.8';
            btn.disabled = true;

            // Prepare WhatsApp message
            const whatsappNumber = "919488100023"; // India country code +91
            const message = `*New Appointment Request*%0A%0A` +
                            `*Name:* ${encodeURIComponent(name)}%0A` +
                            `*Phone:* ${encodeURIComponent(phone)}%0A` +
                            `*Scan Type:* ${encodeURIComponent(service)}%0A` +
                            `*Preferred Date:* ${encodeURIComponent(date)}%0A%0A` +
                            `_Sent from C SCANS KOVAI Website_`;
            
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

            // Redirect after a short delay for better UX
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                
                // Show success state on the button
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Redirected!';
                btn.classList.add('success-state');
                btn.style.backgroundColor = '#388E3C';
                
                setTimeout(() => {
                    form.reset();
                    btn.innerHTML = originalText;
                    btn.classList.remove('success-state');
                    btn.style.backgroundColor = '';
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }, 3000);
            }, 800);
        });
    }

    /* --- Scroll-driven Logo Frame Animation --- */
    const logoImg = document.getElementById('logo-frame');
    if (logoImg) {
        const frameCount = 151;
        const loader = document.getElementById('canvas-loader');

        // Function to get frame path
        const getFramePath = index => (
            `frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
        );

        // Preload array of paths
        const framePaths = [];
        for (let i = 1; i <= frameCount; i++) {
            framePaths.push(getFramePath(i));
        }

        // Cache for loaded images
        const imageCache = [];
        let loadedCount = 0;
        let errorCount = 0;

        framePaths.forEach((path, i) => {
            const img = new Image();
            img.src = path;
            img.onload = () => {
                loadedCount++;
                if (loadedCount + errorCount === frameCount) {
                    if (loader) loader.classList.add('fade-out');
                }
            };
            img.onerror = () => {
                errorCount++;
                if (loadedCount + errorCount === frameCount) {
                    if (loader) loader.classList.add('fade-out');
                }
            };
            imageCache[i] = img;
        });

        const updateFrame = (index) => {
            if (framePaths[index]) {
                logoImg.src = framePaths[index];
            }
        };

        // Map scroll to frame
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollRange = 800; // Animation span
            const scrollFraction = Math.min(scrollTop / scrollRange, 1);
            const frameIndex = Math.min(
                frameCount - 1,
                Math.floor(scrollFraction * frameCount)
            );

            requestAnimationFrame(() => updateFrame(frameIndex));
        });
    }

});
