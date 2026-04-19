

// Mole Wheel Interactions
const wheelSegments = document.querySelectorAll('.wheel-segment');
const moleDetails = document.querySelectorAll('.mole-detail-card');

wheelSegments.forEach(segment => {
    segment.addEventListener('click', function() {
        const moleType = this.getAttribute('data-mole');
        const targetCard = document.getElementById(`mole-${moleType}`);

        if (targetCard) {
            // Smooth scroll to the mole card
            const headerOffset = 100;
            const elementPosition = targetCard.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Add highlight animation
            targetCard.style.transform = 'scale(1.02)';
            setTimeout(() => {
                targetCard.style.transform = 'scale(1)';
            }, 300);
        }
    });
});

// Mole card hover effects
moleDetails.forEach(card => {
    const header = card.querySelector('.mole-detail-header');
    const number = card.querySelector('.mole-number');

    card.addEventListener('mouseenter', () => {
        number.style.transform = 'scale(1.2)';
        number.style.transition = 'transform 0.3s ease';
    });

    card.addEventListener('mouseleave', () => {
        number.style.transform = 'scale(1)';
    });
});

// Smooth reveal on scroll for mole cards
const moleCardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

moleDetails.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.8s ease-out';
    moleCardObserver.observe(card);
});

// Counter animation on hero load
if (document.body.classList.contains('loaded')) {
    const molesSubtitles = document.querySelectorAll('.moles-subtitle');
    molesSubtitles.forEach(sub => {
        sub.classList.add('active');
    });
}

// Keyboard navigation for mole cards
document.addEventListener('keydown', (e) => {
    const visibleCards = Array.from(moleDetails).filter(card => {
        const rect = card.getBoundingClientRect();
        return rect.top >= -100 && rect.top <= window.innerHeight;
    });

    if (visibleCards.length > 0) {
        if (e.key === 'ArrowDown') {
            const currentIndex = Array.from(moleDetails).indexOf(visibleCards[0]);
            if (currentIndex < moleDetails.length - 1) {
                const nextCard = moleDetails[currentIndex + 1];
                nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }
});

// Dynamic segment rotation on wheel hover
wheelSegments.forEach((segment, index) => {
    segment.addEventListener('mouseenter', () => {
        segment.style.zIndex = '100';
    });

    segment.addEventListener('mouseleave', () => {
        setTimeout(() => {
            segment.style.zIndex = '1';
        }, 300);
    });
});

// Console mole trivia
const moleTrivia = [
    'Did you know? The word "mole" comes from the Nahuatl word "mulli" meaning sauce or concoction.',
    'Mole negro can contain up to 36 different ingredients and takes 6+ hours to make.',
    'Oaxaca is known as "the land of seven moles" - each one tells a different story.',
    'Some mole recipes have been passed down for 20+ generations.',
    'The chocolate in mole doesn\'t make it sweet - it adds depth and smoothness.',
];

console.log('%c\ud83c\udf36\ufe0f Mole Trivia \ud83c\udf36\ufe0f', 'color: #8B4513; font-size: 18px; font-weight: bold;');
console.log(moleTrivia[Math.floor(Math.random() * moleTrivia.length)]);
