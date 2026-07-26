document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ Portfolio Dylane Sylla - Fichier main.js chargé avec succès.');

    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 600);
            }, 300); 
        });
    }

    const navbar = document.querySelector('.header-navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });

    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); 

            let isValid = true;

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            const successAlert = document.getElementById('formSuccessAlert');

            document.querySelectorAll('.form-group').forEach(group => group.classList.remove('error'));
            if (successAlert) successAlert.style.display = 'none';

            if (!nameInput || nameInput.value.trim().length < 2) {
                showError(nameInput, 'Veuillez saisir votre nom complet (au moins 2 caractères).');
                isValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput || !emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Veuillez entrer une adresse e-mail valide.');
                isValid = false;
            }

            if (!subjectInput || subjectInput.value.trim().length < 3) {
                showError(subjectInput, 'Veuillez indiquer le sujet de votre message.');
                isValid = false;
            }

            if (!messageInput || messageInput.value.trim().length < 10) {
                showError(messageInput, 'Le message doit contenir au moins 10 caractères.');
                isValid = false;
            }

            if (isValid) {
                if (successAlert) {
                    successAlert.style.display = 'block';
                    successAlert.textContent = '✨ Votre message a été envoyé avec succès ! Dylane vous répondra dans les plus brefs délais.';
                }
                contactForm.reset(); 
            }
        });
    }

    function showError(inputElement, message) {
        if (!inputElement) return;
        const formGroup = inputElement.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('error');
            const errorElement = formGroup.querySelector('.error-message');
            if (errorElement) {
                errorElement.textContent = message;
            }
        }
    }

    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
