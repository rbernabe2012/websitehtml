// Navigation functionality
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.add('hidden');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);

    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    if (!mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
    }
}

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('mobile-menu-icon');
    mobileMenu.classList.toggle('hidden');

    if (mobileMenu.classList.contains('hidden')) {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    } else {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    }
}

// Mobile submenu toggle
function toggleMobileSubMenu() {
    const subMenu = document.getElementById('mobile-submenu-products');
    const icon = document.getElementById('mobile-submenu-icon');
    subMenu.classList.toggle('hidden');
    icon.classList.toggle('rotate-180');
}

// Utility function to validate email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

// Add loading states for buttons
function addButtonLoadingState(button) {
    const originalText = button.innerHTML;
    button.innerHTML = 'Procesando...';
    button.disabled = true;
    
    // Re-enable button after a delay (simulating a network request)
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}

// Initialize page and add event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Show 'inicio' page by default
    showPage('inicio');
    
    // Handle form submission
    const contactForm = document.querySelector('#contacto form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            let firstInvalidField = null;

            // Validate required fields
            const requiredFields = ['nombre', 'email', 'empresa'];
            requiredFields.forEach(fieldName => {
                const input = this.querySelector(`[name="${fieldName}"]`);
                if (input) {
                    let isFieldValid = true;
                    if (!input.value.trim()) {
                        isFieldValid = false;
                    }
                    if (fieldName === 'email' && (input.value.trim() === '' || !validateEmail(input.value.trim()))) {
                        isFieldValid = false;
                    }

                    if (!isFieldValid) {
                        isValid = false;
                        input.style.borderColor = '#ef4444'; // Red border for error
                        if (!firstInvalidField) {
                            firstInvalidField = input;
                        }
                    } else {
                        input.style.borderColor = '#d1d5db'; // Default border
                    }
                }
            });
            
            if (isValid) {
                addButtonLoadingState(contactForm.querySelector('button[type="submit"]'));
                // In a real application, you would send the form data here.
                // For this demo, we'll just show a success message after the loading simulation.
                setTimeout(() => {
                    alert('¡Gracias por tu interés! Nos pondremos en contacto contigo pronto.');
                    this.reset();
                    this.querySelectorAll('input, select, textarea').forEach(el => el.style.borderColor = '#d1d5db');
                }, 2000);
            } else {
                alert('Por favor, completa todos los campos requeridos correctamente.');
                if (firstInvalidField) {
                    firstInvalidField.focus();
                }
            }
        });
    }
    
    // **FIXED**: Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // If the href is just "#", it's likely handled by an onclick attribute.
            // Do not prevent default and do not try to scroll.
            if (href === '#') {
                return;
            }

            // If we have a valid anchor link (e.g., "#section-id"), handle the scroll.
            try {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault(); // Only prevent default if we found a valid target to scroll to.
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            } catch (error) {
                console.error("Could not scroll to anchor:", error);
            }
        });
    });
    
    // Add click tracking to all non-form CTA buttons
    const ctaButtons = document.querySelectorAll('button[onclick*="showPage"]');
    ctaButtons.forEach(button => {
        if (!button.closest('form')) {
            button.addEventListener('click', function() {
                addButtonLoadingState(this);
            });
        }
    });
});
