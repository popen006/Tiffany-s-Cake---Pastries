// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.product-card, .testimonial-card, .value-card, .feature-item, .gallery-item').forEach(el => {
        observer.observe(el);
    });

    // Menu filtering functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            productCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // Gallery lightbox functionality
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (galleryItems.length > 0 && lightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                const title = this.querySelector('h3').textContent;
                const description = this.querySelector('p').textContent;

                lightboxImage.src = img.src;
                lightboxTitle.textContent = title;
                lightboxDescription.textContent = description;

                lightbox.style.display = 'flex';
                setTimeout(() => lightbox.classList.add('active'), 10);
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            setTimeout(() => lightbox.style.display = 'none', 300);
        }
    }

    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Simple form validation
            const requiredFields = contactForm.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.classList.add('error');
                    isValid = false;
                } else {
                    field.classList.remove('error');
                }
            });

            if (isValid) {
                // Simulate form submission
                alert('Thank you for your message! We\'ll get back to you within 24 hours.');
                contactForm.reset();
            }
        });
    }

    // Custom order form functionality
    let currentStep = 1;
    const totalSteps = 4;

    function updateProgress() {
        document.querySelectorAll('.step').forEach((step, index) => {
            if (index + 1 <= currentStep) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    }

    function showStep(step) {
        document.querySelectorAll('.form-step').forEach((stepEl, index) => {
            if (index + 1 === step) {
                stepEl.style.display = 'block';
                setTimeout(() => stepEl.classList.add('active'), 10);
            } else {
                stepEl.classList.remove('active');
                setTimeout(() => stepEl.style.display = 'none', 300);
            }
        });

        // Update navigation buttons
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-btn');

        if (prevBtn && nextBtn && submitBtn) {
            if (step === 1) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'block';
                submitBtn.style.display = 'none';
            } else if (step === totalSteps) {
                prevBtn.style.display = 'block';
                nextBtn.style.display = 'none';
                submitBtn.style.display = 'block';
            } else {
                prevBtn.style.display = 'block';
                nextBtn.style.display = 'block';
                submitBtn.style.display = 'none';
            }
        }

        updateProgress();
    }

    // Navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (currentStep > 1) {
                currentStep--;
                showStep(currentStep);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (validateStep(currentStep)) {
                if (currentStep < totalSteps) {
                    currentStep++;
                    showStep(currentStep);
                }
            }
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener('click', function() {
            if (validateStep(currentStep)) {
                submitOrder();
            }
        });
    }

    function validateStep(step) {
        let isValid = true;

        switch(step) {
            case 1:
                const occasion = document.getElementById('occasion');
                const eventDate = document.getElementById('event-date');
                const customEventName = document.getElementById('custom-event-name');

                if (!occasion || !occasion.value) {
                    showError(occasion, 'Please select an occasion');
                    isValid = false;
                }

                if (!eventDate || !eventDate.value) {
                    showError(eventDate, 'Please select an event date');
                    isValid = false;
                }

                if (occasion && occasion.value === 'custom' && (!customEventName || !customEventName.value)) {
                    showError(customEventName, 'Please enter custom event name');
                    isValid = false;
                }
                break;

            case 2:
                const cakeSize = document.getElementById('cake-size');
                const flavor = document.getElementById('flavor');
                const frosting = document.getElementById('frosting');
                const filling = document.getElementById('filling');

                if (!cakeSize || !cakeSize.value) {
                    showError(cakeSize, 'Please select cake size');
                    isValid = false;
                }
                if (!flavor || !flavor.value) {
                    showError(flavor, 'Please enter flavor');
                    isValid = false;
                }
                if (!frosting || !frosting.value) {
                    showError(frosting, 'Please enter frosting type');
                    isValid = false;
                }
                if (!filling || !filling.value) {
                    showError(filling, 'Please enter filling');
                    isValid = false;
                }
                break;

            case 3:
                const decoration = document.getElementById('decoration');
                if (!decoration || !decoration.value) {
                    showError(decoration, 'Please describe your decoration style');
                    isValid = false;
                }
                break;

            case 4:
                const customerName = document.getElementById('customer-name');
                const customerPhone = document.getElementById('customer-phone');
                const customerEmail = document.getElementById('customer-email');
                const deliveryMethod = document.getElementById('delivery-method');

                if (!customerName || !customerName.value) {
                    showError(customerName, 'Please enter your name');
                    isValid = false;
                }
                if (!customerPhone || !customerPhone.value) {
                    showError(customerPhone, 'Please enter your phone number');
                    isValid = false;
                }
                if (!customerEmail || !customerEmail.value) {
                    showError(customerEmail, 'Please enter your email');
                    isValid = false;
                }
                if (!deliveryMethod || !deliveryMethod.value) {
                    alert('Please select a delivery method');
                    isValid = false;
                }
                break;
        }

        return isValid;
    }

    function showError(field, message) {
        if (field) {
            field.classList.add('error');
            alert(message);
        }
    }

    function submitOrder() {
        // Collect form data
        const orderData = {
            occasion: document.getElementById('occasion')?.value,
            customEventName: document.getElementById('custom-event-name')?.value,
            eventDate: document.getElementById('event-date')?.value,
            cakeSize: document.getElementById('cake-size')?.value,
            flavor: document.getElementById('flavor')?.value,
            frosting: document.getElementById('frosting')?.value,
            filling: document.getElementById('filling')?.value,
            finishingTouches: document.getElementById('finishing-touches')?.value,
            decoration: document.getElementById('decoration')?.value,
            cakeMessage: document.getElementById('cake-message')?.value,
            specialRequests: document.getElementById('special-requests')?.value,
            customerName: document.getElementById('customer-name')?.value,
            customerPhone: document.getElementById('customer-phone')?.value,
            customerEmail: document.getElementById('customer-email')?.value,
            deliveryMethod: document.getElementById('delivery-method')?.value
        };

        // Show success modal
        const successModal = document.getElementById('success-modal');
        if (successModal) {
            successModal.style.display = 'flex';
            setTimeout(() => successModal.classList.add('active'), 10);
        }

        console.log('Order submitted:', orderData);
    }

    // Occasion change handler
    const occasionSelect = document.getElementById('occasion');
    const customEventGroup = document.getElementById('custom-event-group');

    if (occasionSelect && customEventGroup) {
        occasionSelect.addEventListener('change', function() {
            if (this.value === 'custom') {
                customEventGroup.style.display = 'block';
            } else {
                customEventGroup.style.display = 'none';
            }
        });
    }

    // Delivery method selection
    const deliveryOptions = document.querySelectorAll('.delivery-option');
    const deliveryMethodInput = document.getElementById('delivery-method');
    const deliveryNotice = document.getElementById('delivery-notice');

    deliveryOptions.forEach(option => {
        option.addEventListener('click', function() {
            deliveryOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            deliveryMethodInput.value = this.getAttribute('data-value');

            if (deliveryNotice) {
                if (this.getAttribute('data-value') === 'delivery') {
                    deliveryNotice.style.display = 'block';
                } else {
                    deliveryNotice.style.display = 'none';
                }
            }
        });
    });

    // Initialize
    updateProgress();
    showStep(currentStep);

    // Floating animations
    function createFloatingAnimation() {
        const floatingElements = document.querySelectorAll('.floating-card, .bg-shape');

        floatingElements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.5}s`;
        });
    }

    createFloatingAnimation();

    // Parallax effect for hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;

        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${rate}px)`;
        }
    });
});
