/* ============================================
   FUTURISTIC SCI-FI PORTFOLIO
   JavaScript - Interactive Effects & Animations
   ============================================ */

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Smooth scroll to element
 */
function smoothScroll(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Throttle function to limit execution frequency
 */
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// ============================================
// 1. PARTICLE BACKGROUND ANIMATION
// ============================================

class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.5;
        this.life = 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.opacity -= 0.002;

        // Wrap around edges
        if (this.x < 0) this.x = this.canvas.width;
        if (this.x > this.canvas.width) this.x = 0;
        if (this.y < 0) this.y = this.canvas.height;
        if (this.y > this.canvas.height) this.y = 0;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = 'rgba(0, 212, 255, 1)';
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(0, 212, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.particle_container = document.getElementById('particle-container');
        this.createParticles();
        this.animateParticles();
    }

    createParticles() {
        // Create SVG-based particles (pure CSS/DOM approach)
        const colors = ['#00d4ff', '#0099ff', '#9945ff'];
        
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = Math.random() * 3 + 1;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.cssText = `
                left: ${x}%;
                top: ${y}%;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                opacity: ${Math.random() * 0.5 + 0.2};
                box-shadow: 0 0 ${size * 2}px ${color};
                animation: particleFloat ${duration}s linear infinite;
                animation-delay: ${delay}s;
            `;
            
            this.particle_container.appendChild(particle);
        }

        // Add animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translateY(0) translateX(0);
                    opacity: 0;
                }
                10% {
                    opacity: 0.5;
                }
                90% {
                    opacity: 0.5;
                }
                100% {
                    transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    animateParticles() {
        // Particles are animated via CSS
    }
}

// ============================================
// 2. SCROLL PROGRESS INDICATOR
// ============================================

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        progressBar.style.width = scrollPercent + '%';
    }
}

// ============================================
// 3. CUSTOM CURSOR
// ============================================

function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const cursorGlow = document.getElementById('cursor-glow');
    
    if (!cursor || !cursorGlow) return;

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Show custom cursor on desktop
    if (window.innerWidth > 768) {
        cursor.style.display = 'block';
        cursorGlow.style.display = 'block';
    }

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // Cursor effect on interactive elements
    document.addEventListener('mouseover', (e) => {
        if (e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'A' || 
            e.target.classList.contains('nav-link')) {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursorGlow.style.width = '60px';
            cursorGlow.style.height = '60px';
            cursorGlow.style.borderColor = '#00d4ff';
        }
    });

    document.addEventListener('mouseout', (e) => {
        if (e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'A' || 
            e.target.classList.contains('nav-link')) {
            cursor.style.width = '10px';
            cursor.style.height = '10px';
            cursorGlow.style.width = '40px';
            cursorGlow.style.height = '40px';
        }
    });
}

// ============================================
// 4. TYPING TEXT ANIMATION
// ============================================

class TypingAnimation {
    constructor(element, callback) {
        this.element = element;
        this.callback = callback;
        this.originalText = element.textContent;
        this.element.textContent = '';
        this.index = 0;
        this.speed = 50; // milliseconds per character
    }

    start() {
        this.type();
    }

    type() {
        if (this.index < this.originalText.length) {
            this.element.textContent += this.originalText.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        } else {
            if (this.callback) this.callback();
        }
    }
}

// ============================================
// 5. SCROLL REVEAL ANIMATIONS
// ============================================

class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll(
            '.slide-in-left, .slide-in-right, .slide-in-up, .fade-in, .skill-item, .project-card, .timeline-item'
        );
        this.elementStates = new Map();
        
        this.elements.forEach(el => {
            this.elementStates.set(el, false);
            el.style.opacity = '0';
        });

        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.elementStates.get(entry.target)) {
                    this.reveal(entry.target);
                    this.elementStates.set(entry.target, true);
                }
            });
        }, this.observerOptions);

        this.elements.forEach(el => this.observer.observe(el));
    }

    reveal(element) {
        element.style.opacity = '1';
        
        // Calculate stagger effect
        const delay = Array.from(this.elements).indexOf(element) * 0.1;
        element.style.animationDelay = delay + 's';
    }
}

// ============================================
// 6. SKILL BARS ANIMATION
// ============================================

class SkillBarsAnimation {
    constructor() {
        this.skillItems = document.querySelectorAll('.skill-item');
        this.init();
    }

    init() {
        this.skillItems.forEach((item, index) => {
            // Stagger animation
            item.style.animationDelay = (index * 0.1) + 's';
            
            // Trigger fill animation on scroll into view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const progress = entry.target.querySelector('.skill-progress');
                        if (progress && progress.style.animation !== 'fillSkill 2s ease forwards') {
                            progress.style.animation = 'fillSkill 2s ease forwards';
                        }
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(item);
        });
    }
}

// ============================================
// 7. CIRCULAR PROGRESS ANIMATION
// ============================================

class CircularProgress {
    constructor() {
        this.circles = document.querySelectorAll('.circular-skill');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const circle = entry.target;
                    const percent = parseInt(circle.getAttribute('data-percent'));
                    const circumference = 2 * Math.PI * 55; // radius is 55
                    
                    const progressCircle = circle.querySelector('.circle-progress');
                    if (progressCircle) {
                        const offset = circumference - (percent / 100) * circumference;
                        progressCircle.style.strokeDashoffset = offset;
                    }
                    
                    observer.unobserve(circle);
                }
            });
        }, { threshold: 0.5 });

        this.circles.forEach(circle => observer.observe(circle));
    }
}

// ============================================
// 8. HAMBURGER MENU
// ============================================

function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger) return;

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// ============================================
// 9. FORM SUBMISSION
// ============================================

function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit');
    const toast = document.getElementById('submit-toast');

    // Configure your Google Sheets Webhook / Apps Script URL here
    const GOOGLE_SHEETS_WEBHOOK_URL = ''; // <-- Paste your Apps Script Web App URL

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        // Basic validation
        if (!name || !email || !message) {
            showToast('Please fill required fields', 'error');
            return;
        }

        // Disable UI and show loading
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        const payload = {
            name, email, subject, message, timestamp: new Date().toISOString()
        };

        // Helper to show toast
        function showToast(message, type = 'success') {
            const titleEl = document.getElementById('toast-title');
            const msgEl = document.getElementById('toast-message');
            if (type === 'success') titleEl.textContent = 'Message Sent';
            else titleEl.textContent = 'Submission Error';
            msgEl.textContent = message;
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 4500);
            }
        }

        // Wait function to ensure minimum wait time (2s)
        const wait = (ms) => new Promise(res => setTimeout(res, ms));

        try {
            let success = false;

            if (GOOGLE_SHEETS_WEBHOOK_URL) {
                const res = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                success = res.ok;
            } else {
                // No endpoint provided — simulate a network call for demo
                await wait(800);
                success = true;
            }

            // Ensure at least 2 seconds have passed for cinematic feedback
            await wait(1200);

            if (success) {
                form.reset();
                showToast('Thank you — your message was delivered successfully.');
            } else {
                showToast('Server returned an error. Please try again later.', 'error');
            }
        } catch (err) {
            showToast('Network error. Please try again.', 'error');
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });
}

// ============================================
// 10. ANIMATED TYPING SUBTITLE
// ============================================

function initSubtitleTyping() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;

    const texts = [
        'Software Developer | Web Architect | Future Engineer',
        'AI Developer | System Designer | Innovation Pioneer',
        'Full Stack Engineer | Tech Visionary | Code Craftsman'
    ];

    let currentIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[currentIndex];
        
        if (isDeleting) {
            subtitle.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                currentIndex = (currentIndex + 1) % texts.length;
                setTimeout(type, 500);
                return;
            }
        } else {
            subtitle.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(type, 3000);
                return;
            }
        }
        
        setTimeout(type, isDeleting ? 30 : 50);
    }

    type();
}

// ============================================
// 11. PARALLAX SCROLLING EFFECT
// ============================================

function initParallax() {
    const elements = document.querySelectorAll('section');
    
    const parallaxScroll = throttle(() => {
        elements.forEach(el => {
            const scrollPosition = window.scrollY;
            const elementOffset = el.offsetTop;
            const distance = elementOffset - scrollPosition;
            
            if (distance < window.innerHeight && distance > -el.offsetHeight) {
                el.style.transform = `translateY(${distance * 0.1}px)`;
            }
        });
    }, 30);

    window.addEventListener('scroll', parallaxScroll);
}

// Make project cards clickable (uses data-link)
function initProjectLinks() {
    document.querySelectorAll('.project-card[data-link]').forEach(card => {
        card.addEventListener('click', (e) => {
            // avoid clicks on inner links opening twice
            const target = e.target;
            if (target.closest('a')) return;
            const url = card.getAttribute('data-link');
            if (url) window.open(url, '_blank', 'noopener');
        });
    });
}

// ============================================
// 12. NEON GLOW EFFECT ON MOUSE MOVE
// ============================================

function initMouseGlowEffect() {
    const cards = document.querySelectorAll('.glass');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate glow position
            const glowX = (x / rect.width) * 100;
            const glowY = (y / rect.height) * 100;
            
            card.style.background = `
                radial-gradient(circle at ${glowX}% ${glowY}%, 
                    rgba(0, 212, 255, 0.15), 
                    rgba(15, 23, 42, 0.5) 100%)
            `;
        });

        card.addEventListener('mouseleave', () => {
            card.style.background = 'var(--bg-glass)';
        });
    });
}

// ============================================
// 13. HERO TITLE GLOW EFFECT
// ============================================

function initHeroGlowEffect() {
    const heroTitle = document.querySelector('.hero-title');
    
    if (!heroTitle) return;

    document.addEventListener('mousemove', (e) => {
        const rect = heroTitle.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const distance = Math.sqrt(x * x + y * y);
        const maxDistance = Math.sqrt(rect.width * rect.width + rect.height * rect.height);
        const intensity = 1 - (distance / maxDistance);
        
        if (intensity > 0) {
            const glow = Math.max(0, intensity * 30);
            heroTitle.style.textShadow = `
                0 0 ${glow}px rgba(0, 212, 255, ${intensity}),
                0 0 ${glow * 2}px rgba(0, 153, 255, ${intensity * 0.5})
            `;
        }
    });
}



// ============================================
// 14. MAIN INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initializing futuristic portfolio...');

    // Initialize all systems
    const particleSystem = new ParticleSystem();
    initCustomCursor();
    initHamburgerMenu();
    initContactForm();
    initSubtitleTyping();
    
    // Scroll-based features
    new ScrollReveal();
    new SkillBarsAnimation();
    new CircularProgress();
    
    // Visual effects
    initMouseGlowEffect();
    initHeroGlowEffect();
    initParallax();
    initProjectLinks();

    // Scroll progress
    window.addEventListener('scroll', throttle(updateScrollProgress, 30));

    // Typing animation for hero title
    setTimeout(() => {
        const titleElement = document.querySelector('.hero-title');
        if (titleElement) {
            const typing = new TypingAnimation(titleElement, () => {
                console.log('✓ Hero title animation complete');
            });
            typing.start();
        }
    }, 500);

    console.log('✓ Portfolio ready for launch');
});

// ============================================
// 15. PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-lazy]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.lazy;
                img.removeAttribute('data-lazy');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// 16. RESPONSIVE CURSOR
// ============================================

window.addEventListener('resize', () => {
    const cursor = document.getElementById('custom-cursor');
    const cursorGlow = document.getElementById('cursor-glow');
    
    if (window.innerWidth <= 768) {
        document.body.style.cursor = 'auto';
        if (cursor) cursor.style.display = 'none';
        if (cursorGlow) cursorGlow.style.display = 'none';
    } else {
        document.body.style.cursor = 'none';
        if (cursor) cursor.style.display = 'block';
        if (cursorGlow) cursorGlow.style.display = 'block';
    }
});

// ============================================
// 17. SERVICE WORKER FOR PWA (Optional)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you have a service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}

// ============================================
// 18. KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
    // Press 'h' to go to home
    if (e.key === 'h' || e.key === 'H') {
        smoothScroll('#hero');
    }
    // Press 'p' to go to projects
    if (e.key === 'p' || e.key === 'P') {
        smoothScroll('#projects');
    }
    // Press 'c' to go to contact
    if (e.key === 'c' || e.key === 'C') {
        smoothScroll('#contact');
    }
});

// ============================================
// 19. LIGHT BEAM EFFECT
// ============================================

function initLightBeamEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        hero.style.setProperty('--mouse-x', x);
        hero.style.setProperty('--mouse-y', y);
    });
}

// Call on load
window.addEventListener('load', initLightBeamEffect);

// ============================================
// 20. EXPONENTIAL SMOOTH SCROLL
// ============================================

let scrollVelocity = 0;
let targetScroll = 0;

window.addEventListener('wheel', (e) => {
    if (e.ctrlKey) return; // Don't interfere with zoom
    
    targetScroll = window.scrollY;
}, { passive: true });

function smoothScrollExponential() {
    const current = window.scrollY;
    const diff = targetScroll - current;
    
    if (Math.abs(diff) > 0.1) {
        window.scrollBy(0, diff * 0.1);
        requestAnimationFrame(smoothScrollExponential);
    }
}

// Optional: Enable exponential scroll
// requestAnimationFrame(smoothScrollExponential);

// ============================================
// END OF SCRIPT
// ============================================

console.log('%c🔮 Futuristic Portfolio Loaded', 'color: #00d4ff; font-size: 16px; font-weight: bold; text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);');
