document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Menu Toggle Adding 
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');

            // Toggle hamburger animation
            const spans = menuToggle.querySelectorAll('span');
            if (mainNav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu when clicking links
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // 2. Sticky Header Scroll Effect
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 3. Contact Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.form-submit-btn');
            const originalText = submitBtn.innerHTML;

            // Show loading animation on the button
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;

            // Read form fields
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Simulate API Endpoint Sending delay
            setTimeout(() => {
                // Success styling feedback
                submitBtn.innerHTML = 'Sent Successfully!';
                submitBtn.style.backgroundColor = '#10B981'; // Green
                submitBtn.style.boxShadow = '0 4px 14px rgba(16, 185, 129, 0.4)';

                // Clear input fields
                contactForm.reset();

                // Revert button after 3 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.boxShadow = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 4. Pricing Plan Selection Auto-fill
    const pricingButtons = document.querySelectorAll('.pricing-btn');
    const messageField = document.getElementById('message');

    if (pricingButtons.length > 0 && messageField) {
        pricingButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const planName = btn.getAttribute('data-plan');
                if (planName) {
                    messageField.value = `Hi Aqib,\n\nI would like to get started with the "${planName}" package. Here is a brief description of what I want to build/automate:\n\n`;
                    // Focus the cursor at the end of the text
                    messageField.focus();
                    messageField.setSelectionRange(messageField.value.length, messageField.value.length);
                }
            });
        });
    }
});

// Adding Data to Find the Access to Delivery 