// PreSession AI - Interactive functionality

document.addEventListener('DOMContentLoaded', () => {
    // Re-initialize Lucide icons after any dynamic content updates
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Add parallax effect to hero blobs on mouse move (desktop only)
    if (window.matchMedia('(pointer: fine)').matches) {
        const blobs = document.querySelectorAll('.blob');
        let ticking = false;

        document.addEventListener('mousemove', (e) => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const x = e.clientX / window.innerWidth;
                    const y = e.clientY / window.innerHeight;

                    blobs.forEach((blob, index) => {
                        const speed = (index + 1) * 20;
                        const xOffset = (0.5 - x) * speed;
                        const yOffset = (0.5 - y) * speed;
                        
                        blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
                    });
                    
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // Active section highlighting in navigation
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    const highlightNav = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('text-blue-600');
                    link.classList.add('text-slate-600');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.remove('text-slate-600');
                        link.classList.add('text-blue-600');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    // Feature card hover sound effect (subtle)
    const featureCards = document.querySelectorAll('#features .group');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Could add subtle audio feedback here if desired
            card.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    // Intersection Observer for additional stagger effects
    const staggerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe feature cards for additional stagger
    document.querySelectorAll('#features .group').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        staggerObserver.observe(card);
    });

    // Email validation enhancement
    const emailInput = document.querySelector('input[type="email"]');
    if (emailInput) {
        emailInput.addEventListener('blur', (e) => {
            const value = e.target.value;
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            
            if (value && !isValid) {
                e.target.classList.add('border-red-400', 'bg-red-50/10');
                e.target.classList.remove('border-white/20');
            } else {
                e.target.classList.remove('border-red-400', 'bg-red-50/10');
                e.target.classList.add('border-white/20');
            }
        });
    }

    // Console signature
    console.log('%cPreSession AI', 'font-size: 24px; font-weight: bold; color: #3B82F6;');
    console.log('%cEmpowering therapists with clinical intelligence.', 'font-size: 14px; color: #64748B;');
    console.log('%cContact: hello@presession.ai', 'font-size: 12px; color: #94A3B8; font-style: italic;');
});

// Utility function for copying to clipboard (if needed)
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Could show a toast notification here
        console.log('Copied to clipboard:', text);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Mobile menu outside click handler
document.addEventListener('click', (e) => {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuButton = document.querySelector('button[onclick="toggleMobileMenu()"]');
    
    if (!mobileMenu.contains(e.target) && !menuButton.contains(e.target)) {
        mobileMenu.classList.add('hidden');
    }
});