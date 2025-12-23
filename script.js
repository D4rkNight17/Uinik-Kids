document.addEventListener('DOMContentLoaded', function() {
    // ========== VARIABLES GLOBALES ==========
    const loader = document.querySelector('.loader');
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    const contactForm = document.querySelector('.contacto-form');
    const backToTop = document.querySelector('.back-to-top');
    const currentYearSpan = document.getElementById('currentYear');
    
    // ========== INICIALIZACIÓN ==========
    initLoader();
    if (currentYearSpan) initCurrentYear();
    initScrollProgress();
    initScrollAnimations();
    initBackToTop();
    initMenuMobile();
    initForm();
    initSmoothScroll();

    // ========== LOADER ==========
    function initLoader() {
        if (!loader) return;
        
        const isFirstVisit = !sessionStorage.getItem('uinik_visited');
        const loaderProgress = document.querySelector('.loader-progress');
        
        if (isFirstVisit && loaderProgress) {
            let progress = 0;
            const loadInterval = setInterval(() => {
                progress += Math.random() * 25;
                if (progress >= 100) {
                    clearInterval(loadInterval);
                    completeLoader();
                }
                loaderProgress.style.width = `${progress}%`;
            }, 100);
        } else {
            hideLoader();
        }
    }
    
    function completeLoader() {
        setTimeout(() => {
            loader.classList.add('fade-out');
            document.body.style.overflow = 'auto';
            sessionStorage.setItem('uinik_visited', 'true');
            
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 500);
    }
    
    function hideLoader() {
        if (loader) loader.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // ========== AÑO ACTUAL EN FOOTER ==========
    function initCurrentYear() {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // ========== SCROLL PROGRESS BAR ==========
    function initScrollProgress() {
        const progressBar = document.querySelector('.scroll-progress-bar');
        if (!progressBar) return;
        
        window.addEventListener('scroll', () => updateScrollProgress(progressBar));
    }
    
    function updateScrollProgress(progressBar) {
        const windowHeight = document.documentElement.scrollHeight - 
                            document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        
        progressBar.style.width = `${scrolled}%`;
        
        // Cambiar color según progreso
        progressBar.classList.remove('low', 'medium', 'high');
        if (scrolled < 33) {
            progressBar.classList.add('low');
        } else if (scrolled < 66) {
            progressBar.classList.add('medium');
        } else {
            progressBar.classList.add('high');
        }
        
        // Header effect
        const header = document.querySelector('.header');
        if (header) {
            header.style.background = window.scrollY > 50 
                ? 'rgba(26, 26, 26, 0.95)' 
                : 'rgba(26, 26, 26, 0.9)';
        }
    }

    // ========== ANIMACIONES AL SCROLL ==========
    function initScrollAnimations() {
        const observer = new IntersectionObserver(handleIntersection, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        document.querySelectorAll('.servicio-card, .ventaja-card, .contacto-item')
            .forEach(el => observer.observe(el));
    }
    
    function handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }

    // ========== BACK TO TOP ==========
    function initBackToTop() {
        if (!backToTop) return;
        
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 300);
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ========== MENÚ MÓVIL ==========
    function initMenuMobile() {
        if (!menuToggle || !navbar) return;
        
        let isMenuOpen = false;
        
        menuToggle.addEventListener('click', handleMenuToggle);
        document.addEventListener('click', handleDocumentClick);
        
        function handleMenuToggle(e) {
            e.stopPropagation();
            isMenuOpen = !isMenuOpen;
            updateMenuState();
        }
        
        function handleDocumentClick(event) {
            if (isMenuOpen && 
                !navbar.contains(event.target) && 
                !menuToggle.contains(event.target)) {
                isMenuOpen = false;
                updateMenuState();
            }
        }
        
        function updateMenuState() {
            if (isMenuOpen) {
                showMenu();
            } else {
                hideMenu();
            }
        }
        
        function showMenu() {
            navbar.style.display = 'flex';
            menuToggle.classList.add('active');
            menuToggle.setAttribute('aria-expanded', 'true');
            
            if (window.innerWidth <= 768) {
                navbar.style.position = 'fixed';
                navbar.style.top = '80px';
                navbar.style.left = '0';
                navbar.style.width = '100%';
                navbar.style.backgroundColor = 'var(--graphite-dark)';
                navbar.style.padding = '2rem';
                navbar.style.flexDirection = 'column';
                navbar.style.alignItems = 'center';
                navbar.style.gap = '1.5rem';
                navbar.style.borderTop = '1px solid var(--graphite-medium)';
                navbar.style.zIndex = '1000';
            }
        }
        
        function hideMenu() {
            navbar.style.display = 'none';
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
        
        // Cerrar menú al hacer clic en enlace
        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(() => {
                    isMenuOpen = false;
                    hideMenu();
                }, 300);
            });
        });
    }

    // ========== FORMULARIO ==========
    function initForm() {
        if (!contactForm) return;
        
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        const submitBtn = contactForm.querySelector('.btn-primary');
        
        if (!submitBtn) return;
        
        // Focus effects
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
        });
        
        // Submit handler
        contactForm.addEventListener('submit', handleFormSubmit);
        
        function handleFormSubmit(e) {
            e.preventDefault();
            
            const originalText = submitBtn.innerHTML;
            
            // Animación de carga
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simular envío
            setTimeout(() => {
                // Éxito
                submitBtn.innerHTML = '<i class="fas fa-check"></i> ¡Enviado!';
                submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
                
                // Restaurar después de 2 segundos
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    contactForm.reset();
                    
                    // Reset focus states
                    inputs.forEach(input => {
                        input.parentElement.classList.remove('focused');
                    });
                    
                    showNotification('Mensaje enviado. Te contactaremos pronto.', 'success');
                }, 2000);
            }, 1500);
        }
    }

    // ========== SMOOTH SCROLL ==========
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', handleSmoothScroll);
        });
    }
    
    function handleSmoothScroll(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId === '#' || !targetId.startsWith('#')) return;
        
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Cerrar menú móvil si está abierto
            if (window.innerWidth <= 768 && menuToggle && navbar) {
                menuToggle.classList.remove('active');
                navbar.style.display = 'none';
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        }
    }

    // ========== NOTIFICACIONES ==========
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.setAttribute('role', 'alert');
        notification.textContent = message;
        
        // Estilos inline
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--graphite);
            color: var(--white);
            padding: 15px 20px;
            border-radius: 4px;
            border-left: 4px solid ${type === 'success' ? '#27ae60' : 'var(--ash)'};
            z-index: 10000;
            transform: translateX(120%);
            transition: transform 0.3s ease;
            max-width: 300px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(notification);
        
        // Mostrar
        setTimeout(() => notification.style.transform = 'translateX(0)', 10);
        
        // Ocultar automáticamente
        const hideTimeout = setTimeout(() => {
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
        
        // Botón para cerrar manualmente
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: var(--ash);
            font-size: 1.2rem;
            position: absolute;
            top: 10px;
            right: 10px;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        closeBtn.addEventListener('click', () => {
            clearTimeout(hideTimeout);
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => notification.remove(), 300);
        });
        
        notification.appendChild(closeBtn);
    }

    // ========== OPTIMIZACIONES FINALES ==========
    
    // Prevenir animaciones si el usuario prefiere reducirlas
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.scrollBehavior = 'auto';
        
        // Desactivar algunas animaciones
        const animatedElements = document.querySelectorAll('*');
        animatedElements.forEach(el => {
            el.style.animation = 'none';
            el.style.transition = 'none';
        });
    }
});