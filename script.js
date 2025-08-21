// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.main-nav ul');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.main-nav a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            validateContactForm();
        });
    }

    // Dynamic Events Loading (Bonus Feature)
    loadDynamicEvents();

    // Image Gallery Functionality
    initializeImageGallery();
});

// Contact Form Validation
function validateContactForm() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    let isValid = true;

    // Clear previous errors
    clearErrors();

    // Name validation
    if (!name.value.trim()) {
        showError('nameError', 'Name is required');
        isValid = false;
    }

    // Email validation
    if (!email.value.trim()) {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    // Message validation
    if (!message.value.trim()) {
        showError('messageError', 'Message is required');
        isValid = false;
    }

    if (isValid) {
        // Simulate form submission
        showSuccessMessage();
        contactForm.reset();
    }
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });
}

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        background: #4CAF50;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        margin-bottom: 1rem;
        text-align: center;
    `;
    successDiv.textContent = 'Thank you! Your message has been sent successfully.';
    
    contactForm.insertBefore(successDiv, contactForm.firstChild);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Dynamic Events Loading
function loadDynamicEvents() {
    const eventsData = [
        {
            type: 'upcoming',
            day: '25',
            month: 'AUG',
            title: 'AI Ethics Workshop',
            time: '2:00 PM - 4:00 PM',
            description: 'Deep dive into responsible AI development and ethical considerations in modern AI systems.'
        },
        {
            type: 'upcoming',
            day: '30',
            month: 'AUG',
            title: 'Salesforce Trailhead Challenge',
            time: '10:00 AM - 6:00 PM',
            description: 'Competitive coding challenge focusing on Salesforce development and Agentforce implementation.'
        },
        {
            type: 'past',
            day: '21',
            month: 'AUG',
            title: 'Agentblazer Club Launch',
            time: '9:15 AM - 2:00 PM',
            description: 'Official inauguration of the club with keynote speakers and project presentations.'
        }
    ];

    // This function can be extended to dynamically load events from JSON
    console.log('Events data loaded:', eventsData);
}

// Image Gallery Functionality
function initializeImageGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            // Create modal overlay
            const modal = document.createElement('div');
            modal.className = 'gallery-modal';
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 2000;
                cursor: pointer;
            `;
            
            const img = this.querySelector('.gallery-img').cloneNode();
            img.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
            `;
            
            modal.appendChild(img);
            document.body.appendChild(modal);
            
            // Close modal on click
            modal.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
            
            // Close modal on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && document.querySelector('.gallery-modal')) {
                    document.body.removeChild(document.querySelector('.gallery-modal'));
                }
            });
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to navigation
window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});
