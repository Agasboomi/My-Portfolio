// Set Current Year in Footer
document.getElementById('year').textContent = new Date().getFullYear();

// --- Splash Screen Logic ---
window.addEventListener('load', () => {
    let progress = 0;
    const bar = document.getElementById('loading-bar');
    const splash = document.getElementById('splash');

    const interval = setInterval(() => {
        progress += 2; // Speed of loading
        bar.style.width = `${progress}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                splash.style.opacity = '0';
                splash.style.transform = 'translateY(-20px)';
                splash.style.filter = 'blur(10px)';
                
                setTimeout(() => {
                    splash.style.display = 'none';
                    // Trigger Hero Animations
                    document.querySelectorAll('.hero-reveal').forEach(el => {
                        el.classList.remove('opacity-0', 'translate-y-8');
                    });
                }, 600);
            }, 300);
        }
    }, 20);
});

// --- Animated Canvas Background ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let width, height;

const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 1.5 + 0.5;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.fill();
    }
}

function initCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    const particleCount = Math.min(Math.floor((width * height) / 15000), 100);
    particles = Array.from({ length: particleCount }, () => new Particle());
}

function drawLines() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 - distance / 2400})`;
                ctx.stroke();
            }
        }
    }
}

function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    // Draw soft gradient mesh background
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#0a0a0a');
    gradient.addColorStop(0.5, '#111827');
    gradient.addColorStop(1, '#020617');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    if (!isReducedMotion) {
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        drawLines();
    }

    requestAnimationFrame(animateCanvas);
}

initCanvas();
animateCanvas();

window.addEventListener('resize', () => {
    initCanvas();
});

// --- Scroll Animations (Intersection Observer) ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-8', 'scale-95');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
    } else {
        navbar.classList.remove('nav-scrolled');
    }
});

// --- Mobile Menu Toggle ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let isMenuOpen = false;

function toggleMenu() {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
        mobileMenu.classList.remove('hidden');
        // Small delay to allow display:block to apply before animating opacity
        setTimeout(() => {
            mobileMenu.classList.remove('opacity-0');
        }, 10);
        mobileMenuBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>';
    } else {
        mobileMenu.classList.add('opacity-0');
        setTimeout(() => {
            mobileMenu.classList.add('hidden');
        }, 300);
        mobileMenuBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
    }
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMenu);
}
if (mobileLinks) {
    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
}

// --- Experience Accordion Toggle ---
function toggleAccordion(element) {
    const card = element.closest('.exp-card');
    const content = card.querySelector('.exp-content');
    const icon = card.querySelector('.chevron-icon');
    
    const isOpen = card.classList.contains('active');
    
    // Close all other accordions
    document.querySelectorAll('.exp-card').forEach(c => {
        c.classList.remove('active');
        const cContent = c.querySelector('.exp-content');
        const cIcon = c.querySelector('.chevron-icon');
        if (cContent) {
            cContent.style.maxHeight = null;
            cContent.style.opacity = '0';
        }
        if (cIcon) {
            cIcon.style.transform = 'rotate(0deg)';
        }
    });

    if (!isOpen) {
        card.classList.add('active');
        content.style.maxHeight = content.scrollHeight + "px";
        content.style.opacity = '1';
        icon.style.transform = 'rotate(180deg)';
    }
}

// Open the first experience card by default
window.addEventListener('load', () => {
    const firstCard = document.querySelector('.exp-card');
    if (firstCard) {
        setTimeout(() => {
            const clickableArea = firstCard.querySelector('.cursor-pointer');
            if (clickableArea) toggleAccordion(clickableArea);
        }, 2000);
    }
});