// Theme Toggle with error handling
try {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.querySelector('.theme-icon');
    const html = document.documentElement;

    if (!themeToggle || !themeIcon) {
        console.warn('Theme toggle elements not found');
    } else {
        // Check for saved theme preference or default to light mode
        const currentTheme = localStorage.getItem('theme') || 'light';
        html.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);

        function updateThemeIcon(theme) {
            if (themeIcon) {
                themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
            }
        }

        function toggleTheme() {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            html.setAttribute('data-theme', newTheme);
            try {
                localStorage.setItem('theme', newTheme);
            } catch (e) {
                console.warn('Could not save theme preference:', e);
            }
            updateThemeIcon(newTheme);
        }

        themeToggle.addEventListener('click', toggleTheme);
        themeToggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleTheme();
            }
        });
    }
} catch (error) {
    console.error('Theme toggle initialization error:', error);
}

// Mobile Menu Toggle with error handling
try {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburger || !navMenu) {
        console.warn('Mobile menu elements not found');
    } else {
        hamburger.addEventListener('click', () => {
            const isActive = navMenu.classList.toggle('active');

            // Update ARIA attributes
            hamburger.setAttribute('aria-expanded', isActive);
            hamburger.setAttribute('aria-label', isActive ? 'Затвори меню' : 'Отвори меню');

            // Animate hamburger icon
            const spans = hamburger.querySelectorAll('span');
            if (spans.length >= 3) {
                if (isActive) {
                    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                    spans[1].style.opacity = '0';
                    spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                hamburger.setAttribute('aria-label', 'Отвори меню');

                // Reset hamburger icon
                const spans = hamburger.querySelectorAll('span');
                if (spans.length >= 3) {
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
    }
} catch (error) {
    console.error('Mobile menu initialization error:', error);
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Contact form submission with validation
const contactForm = document.getElementById('contactForm');

// Form validation helper functions
function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    input.classList.add('error');
    input.classList.remove('success');
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', errorMessage.id || `error-${input.id}`);
    errorMessage.textContent = message;
}

function showSuccess(input) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    input.classList.add('success');
    input.classList.remove('error');
    input.setAttribute('aria-invalid', 'false');
    input.removeAttribute('aria-describedby');
    errorMessage.textContent = '';
}

function clearValidation(input) {
    const formGroup = input.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    input.classList.remove('error', 'success');
    errorMessage.textContent = '';
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateName(name) {
    return name.trim().length >= 2;
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// Real-time validation on blur
const nameInput = document.getElementById('contact-name');
const emailInput = document.getElementById('contact-email');
const messageInput = document.getElementById('contact-message');

nameInput.addEventListener('blur', () => {
    const value = nameInput.value.trim();
    if (!value) {
        clearValidation(nameInput);
    } else if (!validateName(value)) {
        showError(nameInput, 'Името трябва да съдържа поне 2 символа');
    } else {
        showSuccess(nameInput);
    }
});

emailInput.addEventListener('blur', () => {
    const value = emailInput.value.trim();
    if (!value) {
        clearValidation(emailInput);
    } else if (!validateEmail(value)) {
        showError(emailInput, 'Моля, въведете валиден имейл адрес');
    } else {
        showSuccess(emailInput);
    }
});

messageInput.addEventListener('blur', () => {
    const value = messageInput.value.trim();
    if (!value) {
        clearValidation(messageInput);
    } else if (!validateMessage(value)) {
        showError(messageInput, 'Съобщението трябва да съдържа поне 10 символа');
    } else {
        showSuccess(messageInput);
    }
});

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = messageInput.value.trim();

    // Reset previous feedback
    const formFeedback = document.querySelector('.form-feedback');
    formFeedback.className = 'form-feedback';
    formFeedback.textContent = '';

    // Validate all fields
    let isValid = true;

    if (!name) {
        showError(nameInput, 'Моля, въведете вашето име');
        isValid = false;
    } else if (!validateName(name)) {
        showError(nameInput, 'Името трябва да съдържа поне 2 символа');
        isValid = false;
    } else {
        showSuccess(nameInput);
    }

    if (!email) {
        showError(emailInput, 'Моля, въведете вашия имейл');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError(emailInput, 'Моля, въведете валиден имейл адрес');
        isValid = false;
    } else {
        showSuccess(emailInput);
    }

    if (!message) {
        showError(messageInput, 'Моля, въведете вашето съобщение');
        isValid = false;
    } else if (!validateMessage(message)) {
        showError(messageInput, 'Съобщението трябва да съдържа поне 10 символа');
        isValid = false;
    } else {
        showSuccess(messageInput);
    }

    if (!isValid) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Моля, коригирайте грешките преди изпращане.';
        return;
    }

    // Disable submit button temporarily
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Изпраща се...</span>';

    try {
        // OPTION 1: Using Web3Forms (Free service)
        // Sign up at https://web3forms.com to get your access key
        const web3formsKey = 'YOUR_WEB3FORMS_ACCESS_KEY'; // Replace with your key

        const formData = new FormData();
        formData.append('access_key', web3formsKey);
        formData.append('name', name);
        formData.append('email', email);
        formData.append('subject', subject || 'Ново съобщение от уебсайта');
        formData.append('message', message);

        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (response.ok && data.success) {
            // Show success message
            formFeedback.className = 'form-feedback success';
            formFeedback.textContent = 'Благодарим Ви за съобщението! Ще се свържем с Вас скоро.';

            // Reset form
            contactForm.reset();
            clearValidation(nameInput);
            clearValidation(emailInput);
            clearValidation(messageInput);

            // Clear success message after 5 seconds
            setTimeout(() => {
                formFeedback.className = 'form-feedback';
                formFeedback.textContent = '';
            }, 5000);
        } else {
            throw new Error(data.message || 'Грешка при изпращане');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Възникна грешка при изпращането. Моля, опитайте отново или използвайте имейл адреса по-долу.';
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    }

    /* OPTION 2: Using FormSpree (Alternative free service)
    try {
        const response = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                subject: subject,
                message: message
            })
        });

        if (response.ok) {
            // Success handling (same as above)
        }
    } catch (error) {
        // Error handling (same as above)
    }
    */

    /* OPTION 3: Using your own backend API
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content
            },
            body: JSON.stringify({
                name: name,
                email: email,
                subject: subject,
                message: message
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Success handling (same as above)
        }
    } catch (error) {
        // Error handling (same as above)
    }
    */
});

// Navbar background change on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations with fallback
if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card, .portfolio-item, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
} else {
    // Fallback: show all elements immediately
    document.querySelectorAll('.service-card, .portfolio-item, .stat-item').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
}

// Portfolio item color variations using CSS variables
const portfolioImages = document.querySelectorAll('.portfolio-image');

portfolioImages.forEach((img, index) => {
    img.style.background = `var(--portfolio-gradient-${(index % 6) + 1})`;
});

// Add loading state
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Parallax effect for hero shapes
window.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed * 50;
        const y = (mouseY - 0.5) * speed * 50;
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Add scroll progress indicator with error handling
const createScrollProgress = () => {
    try {
        const progressBar = document.createElement('div');
        progressBar.setAttribute('role', 'progressbar');
        progressBar.setAttribute('aria-label', 'Прогрес на скролиране');
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #667eea, #764ba2);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
            progressBar.style.width = scrollPercent + '%';
            progressBar.setAttribute('aria-valuenow', Math.round(scrollPercent));
        });
    } catch (error) {
        console.error('Failed to create scroll progress indicator:', error);
    }
};

createScrollProgress();

// Add number counter animation for stats
const animateCounters = () => {
    const counters = document.querySelectorAll('.hero-stats .stat strong, .stat-item h3');

    const animateValue = (element, start, end, duration) => {
        const range = end - start;
        let current = start;
        const increment = range / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                element.textContent = element.textContent.includes('+') ? end + '+' : end;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
            }
        }, 16);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                entry.target.textContent = '0' + (text.includes('+') ? '+' : '');
                animateValue(entry.target, 0, number, 2000);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
};

animateCounters();

// Add testimonial rotation (optional enhancement)
const testimonials = document.querySelectorAll('.testimonial-card');
testimonials.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.style.animation = 'fadeInUp 0.6s ease-out backwards';
});

// Infinite Testimonials Scroll - Clone testimonials for seamless loop
const testimonialsTrack = document.querySelector('.testimonials-track');
if (testimonialsTrack) {
    const testimonialCards = Array.from(testimonialsTrack.children);
    // Clone all testimonials and append them to create seamless loop
    testimonialCards.forEach(card => {
        const clone = card.cloneNode(true);
        testimonialsTrack.appendChild(clone);
    });
}

// 3D Carousel functionality
(function() {
    const carousel = document.querySelector('.carousel-3d-container');
    if (!carousel) return;

    let currentRotation = 0;
    let isHovering = false;
    let rotationSpeed = 0;
    let lastMouseX = window.innerWidth / 2;
    const autoRotationSpeed = 360 / (80 * 60);
    const totalImages = 14;
    const anglePerImage = 360 / totalImages;
    const centerThreshold = 50;
    let isCentering = false;

    function animate() {
        if (isCentering) {
            const nearestImageAngle = Math.round(currentRotation / anglePerImage) * anglePerImage;
            const diff = nearestImageAngle - currentRotation;

            if (Math.abs(diff) < 0.1) {
                currentRotation = nearestImageAngle;
                isCentering = false;
            } else {
                currentRotation += diff * 0.1;
            }
        } else if (isHovering) {
            currentRotation += rotationSpeed;
        } else {
            currentRotation += autoRotationSpeed;
        }
        carousel.style.transform = `rotateX(-8deg) rotateY(${currentRotation}deg)`;
        requestAnimationFrame(animate);
    }

    animate();

    carousel.addEventListener('mouseenter', (e) => {
        isHovering = true;
        lastMouseX = e.clientX;
    });

    carousel.addEventListener('mousemove', (e) => {
        if (!isHovering) return;

        const centerX = window.innerWidth / 2;
        const mouseX = e.clientX;
        const distanceFromCenter = mouseX - centerX;

        if (Math.abs(distanceFromCenter) < centerThreshold) {
            isCentering = true;
            rotationSpeed = 0;
        } else {
            isCentering = false;
            const speedMultiplier = -0.2 / centerX;
            rotationSpeed = distanceFromCenter * speedMultiplier;
        }
    });

    carousel.addEventListener('mouseleave', () => {
        isHovering = false;
        isCentering = false;
        rotationSpeed = 0;
    });

    // Keyboard navigation for carousel
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            currentRotation -= anglePerImage;
            e.preventDefault();
        } else if (e.key === 'ArrowRight') {
            currentRotation += anglePerImage;
            e.preventDefault();
        }
    });

    // Touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - move carousel right (more intuitive)
                currentRotation -= anglePerImage;
            } else {
                // Swiped right - move carousel left (more intuitive)
                currentRotation += anglePerImage;
            }
        }
    }
})();

// Testimonials pause button functionality
const pauseButton = document.querySelector('.testimonials-pause');
if (pauseButton) {
    let isPaused = false;
    pauseButton.addEventListener('click', () => {
        isPaused = !isPaused;
        const track = document.querySelector('.testimonials-track');
        if (track) {
            track.style.animationPlayState = isPaused ? 'paused' : 'running';
            pauseButton.textContent = isPaused ? '▶️ Продължи' : '⏸️ Пауза';
            pauseButton.setAttribute('aria-pressed', isPaused);
        }
    });
}
