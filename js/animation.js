document.addEventListener('DOMContentLoaded', () => {

    const revealElements = document.querySelectorAll('.reveal-fade, .reveal-up, .reveal-left, .reveal-right');

    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');

                    if (entry.target.classList.contains('skill-card') || entry.target.classList.contains('skill-bar-wrapper')) {
                        animateSkillBars(entry.target);
                    }

                    if (entry.target.classList.contains('counter-box')) {
                        animateCounter(entry.target);
                    }

                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.15, 
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => revealObserver.observe(element));
    } else {
        
        revealElements.forEach(element => element.classList.add('active'));
    }

    function animateSkillBars(container) {
        const skillFills = container.querySelectorAll('.skill-bar-fill');
        skillFills.forEach(fill => {
            const percentage = fill.getAttribute('data-percentage') || '0%';
            fill.style.width = percentage;
        });
    }

    document.querySelectorAll('.skill-bar-fill').forEach(fill => {
        const rect = fill.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            const percentage = fill.getAttribute('data-percentage') || '0%';
            fill.style.width = percentage;
        }
    });

    function animateCounter(container) {
        const counterElement = container.querySelector('.counter-number');
        if (!counterElement || counterElement.getAttribute('data-animated') === 'true') return;

        const target = parseInt(counterElement.getAttribute('data-target') || '0', 10);
        const duration = 2000; 
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = target / steps;

        let current = 0;
        counterElement.setAttribute('data-animated', 'true');

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counterElement.textContent = target;
                clearInterval(timer);
            } else {
                counterElement.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        
        const words = [
            "Étudiant en Génie Logiciel",
            "Passionné de Web & Software",
            "Futur Price Engineer en Finance",
            "Développeur Web Full Stack"
        ];

        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; 
            } else {
                typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100; 
            }

            if (!isDeleting && charIndex === currentWord.length) {
                
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }

        setTimeout(type, 800);
    }
});
