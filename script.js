// Oaxaca Restaurant - Interactive Animations & Effects

// ============================================
// VIDEO DEBUG - Check if video loads
// ============================================
window.addEventListener('DOMContentLoaded', () => {
    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo) {
        console.log('Video element found, attempting to load...');
        heroVideo.load();

        heroVideo.addEventListener('canplaythrough', () => {
            console.log('Video loaded successfully!');
        });

        heroVideo.addEventListener('error', (e) => {
            console.error('Video error:', e);
            console.log('Video file not found or failed to load');
        });
    } else {
        console.log('No hero video element found');
    }
});

// ============================================
// IMAGE FALLBACK HANDLERS (hide if missing)
// ============================================
const tamalesImg = document.getElementById('tamalesImg');
if (tamalesImg) {
    tamalesImg.addEventListener('error', function() {
        console.log('tamales.jpg not found - showing placeholder');
        this.style.display = 'none';
        const placeholder = this.nextElementSibling;
        if (placeholder) placeholder.style.display = 'flex';
    });
}

// ============================================
// PRELOADER
// ============================================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');

            setTimeout(() => {
                preloader.style.display = 'none';
                // Start stat counter animation after preloader
                startCounterAnimations();
            }, 500);
        }, 2000);
    }
});

// ============================================
// MOBILE MENU
// ============================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// COUNTER ANIMATIONS
// ============================================
function startCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + (target === 500 ? '+' : '+');
            }
        };

        updateCounter();
    });
}

// ============================================
// PARALLAX EFFECT ON HERO
// ============================================
const hero = document.querySelector('.hero');
const spiceParticles = document.querySelectorAll('.spice');

if (hero) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        if (scrolled < heroHeight) {
            // Parallax background
            hero.style.backgroundPositionY = `${scrolled * 0.5}px`;

            // Spice particle movement
            spiceParticles.forEach((spice, index) => {
                const speed = 0.2 + (index * 0.1);
                spice.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// HEADER BACKGROUND ON SCROLL
// ============================================
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        header.style.background = 'rgba(44, 24, 16, 0.98)';
        header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
        header.style.background = 'linear-gradient(to bottom, rgba(44, 24, 16, 0.98), rgba(44, 24, 16, 0.95))';
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
    }
});

// ============================================
// MOBILE MENU CLOSE ON ESC
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks && navLinks.classList.contains('active')) {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ============================================
// STAGGERED ANIMATION ON PAGE LOAD
// ============================================
window.addEventListener('load', () => {
    const words = document.querySelectorAll('.reveal-word');
    words.forEach((word, index) => {
        word.style.animationDelay = `${index * 0.1}s`;
    });
});

// ============================================
// Mole Card Hover Sound Effect (Optional)
// ============================================
const moleCards = document.querySelectorAll('.mole-card');

moleCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Subtle scale animation trigger
        card.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transition = 'all 0.4s ease';
    });
});

// ============================================
// TEXT SCRAMBLE EFFECT (Optional Hero Enhancement)
// ============================================
class TextScramble {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }

    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise(resolve => this.resolve = resolve);
        this.queue = [];

        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 40);
            const end = start + Math.floor(Math.random() * 40);
            this.queue.push({ from, to, start, end });
        }

        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }

    update() {
        let output = '';
        let complete = 0;

        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];

            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="dupe">${char}</span>`;
            } else {
                output += from;
            }
        }

        this.el.innerHTML = output;

        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }

    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

// ============================================
// INITIALIZE TEXT SCRAMBLE (Optional)
// ============================================
/*
const el = document.querySelector('.hero-description');
if (el) {
    const fx = new TextScramble(el);
    const originalText = el.textContent;

    let counter = 0;
    const texts = [
        originalText,
        'Where ancient Zapotec traditions meet modern passion.',
        'Every mole tells a story.'
    ];

    const next = () => {
        fx.setText(texts[counter]).then(() => {
            setTimeout(next, 3000);
        });
        counter = (counter + 1) % texts.length;
    };

    next();
}
*/

// ============================================
// CONSOLE EASTER EGG
// ============================================
console.log('%c\ud83c\udf2e Welcome to Oaxaca! \ud83c\udf2e', 'color: #C25E00; font-size: 24px; font-weight: bold;');
console.log('%cMade with love and a lot of mole.', 'color: #8B4513; font-size: 14px;');

// ============================================
// MENU ITEM STAGGERED ANIMATION
// ============================================
const menuItems = document.querySelectorAll('.menu-item');
if (menuItems.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 50); // Stagger effect
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  menuItems.forEach(item => observer.observe(item));
}
