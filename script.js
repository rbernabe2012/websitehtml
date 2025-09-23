document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('mobile-menu-icon');
    const mobileSubMenu = document.getElementById('mobile-submenu-products');
    const mobileSubMenuIcon = document.getElementById('mobile-submenu-icon');
    const contactForm = document.querySelector('#contacto form');
    const desktopProductsButton = document.getElementById('desktop-products-button');
    const mobileProductsButton = document.getElementById('mobile-submenu-button');

    const productPages = [
        'zabbix.html', 'otobo.html', 'glpi.html', 'bots-ventas.html', 'twenty-crm.html',
        'bots-servicio.html', 'zammad.html', 'contact-center.html', 'bots-voz.html'
    ];

    function updateActiveNav() {
        const currentPage = window.location.pathname.split('/').pop();
        const isProductPage = productPages.includes(currentPage);

        // Reset all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('text-purple-600', 'font-bold');
        });
        document.querySelectorAll('.group > .nav-link').forEach(link => {
            link.classList.remove('text-purple-600', 'font-bold');
        });
         mobileProductsButton.classList.remove('text-purple-600', 'font-bold');


        // Activate current page link
        document.querySelectorAll(`.nav-link[href="${currentPage}"]`).forEach(link => {
            link.classList.add('text-purple-600', 'font-bold');
        });

        if (currentPage === '' || currentPage === 'index.html') {
            document.querySelectorAll('.nav-link[href="index.html"]').forEach(link => {
                link.classList.add('text-purple-600', 'font-bold');
            });
        }


        // Activate "Productos" button if a product page is active
        if (isProductPage) {
            if(desktopProductsButton) desktopProductsButton.classList.add('text-purple-600', 'font-bold');
            if(mobileProductsButton) mobileProductsButton.classList.add('text-purple-600', 'font-bold');
        }
    }

    function toggleMobileMenu() {
        mobileMenu.classList.toggle('hidden');
        const isHidden = mobileMenu.classList.contains('hidden');
        menuIcon.classList.toggle('fa-times', !isHidden);
        menuIcon.classList.toggle('fa-bars', isHidden);
    }

    function toggleMobileSubMenu() {
        mobileSubMenu.classList.toggle('hidden');
        mobileSubMenuIcon.classList.toggle('rotate-180');
    }

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }

    if (mobileProductsButton) {
        mobileProductsButton.addEventListener('click', toggleMobileSubMenu);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                const submitButton = contactForm.querySelector('button[type="submit"]');
                addButtonLoadingState(submitButton);
                setTimeout(() => {
                    alert('¡Gracias por tu interés! Nos pondremos en contacto contigo pronto.');
                    contactForm.reset();
                    clearAllErrors();
                }, 2000);
            }
        });
    }

    function validateForm() {
        let isValid = true;
        clearAllErrors();

        const nameField = document.getElementById('nombre');
        if (!nameField.value.trim()) {
            showError(nameField, 'El nombre es obligatorio.');
            isValid = false;
        }

        const emailField = document.getElementById('email');
        if (!emailField.value.trim()) {
            showError(emailField, 'El email es obligatorio.');
            isValid = false;
        } else if (!validateEmail(emailField.value)) {
            showError(emailField, 'Por favor, introduce un email válido.');
            isValid = false;
        }

        const companyField = document.getElementById('empresa');
        if (!companyField.value.trim()) {
            showError(companyField, 'El nombre de la empresa es obligatorio.');
            isValid = false;
        }

        return isValid;
    }

    function showError(inputElement, message) {
        inputElement.style.borderColor = '#ef4444'; // Red border
        const errorDiv = inputElement.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains('error-message')) {
            errorDiv.textContent = message;
        }
    }

    function clearAllErrors() {
        const errorMessages = contactForm.querySelectorAll('.error-message');
        errorMessages.forEach(div => div.textContent = '');
        const inputs = contactForm.querySelectorAll('input, select');
        inputs.forEach(input => input.style.borderColor = '#d1d5db');
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function addButtonLoadingState(button) {
        const originalText = button.innerHTML;
        button.innerHTML = 'Procesando...';
        button.disabled = true;

        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
        }, 1500);
    }

    updateActiveNav();
});
