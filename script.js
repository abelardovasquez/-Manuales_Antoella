// ===== SCRIPT AVANZADO PARA MANUALES PANADERÍA ANTONELLA =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== INICIALIZACIÓN DE AOS =====
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // ===== LOADING SCREEN =====
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Simular carga
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);

    // ===== ANIMACIONES DE ENTRADA MEJORADAS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Agregar clase para animaciones adicionales
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos para animaciones
    document.querySelectorAll('.manual-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 1s ease, transform 1s ease';
        observer.observe(card);
    });

    // ===== EFECTOS DE HOVER AVANZADOS =====
    document.querySelectorAll('.manual-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Efecto neumórfico mejorado
            this.style.boxShadow = 'var(--shadow-neumorph-large)';
            
            // Animar elementos internos
            const badge = this.querySelector('.manual-badge');
            const title = this.querySelector('.manual-title');
            const description = this.querySelector('.manual-description');
            const features = this.querySelectorAll('.feature');
            
            if (badge) {
                badge.style.transform = 'translateX(15px) scale(1.1)';
                badge.style.boxShadow = 'var(--shadow-neumorph)';
            }
            if (title) {
                title.style.color = 'var(--color-primary)';
                title.style.transform = 'translateX(5px)';
            }
            if (description) {
                description.style.color = 'var(--color-gray)';
            }
            
            // Animar características con delay
            features.forEach((feature, index) => {
                setTimeout(() => {
                    feature.style.transform = 'translateX(15px)';
                    feature.style.background = 'var(--neumorph-bg)';
                    feature.style.boxShadow = 'var(--shadow-neumorph-small)';
                }, index * 100);
            });
        });

        card.addEventListener('mouseleave', function() {
            // Restaurar efectos neumórficos
            this.style.boxShadow = 'var(--shadow-neumorph)';
            
            const badge = this.querySelector('.manual-badge');
            const title = this.querySelector('.manual-title');
            const description = this.querySelector('.manual-description');
            const features = this.querySelectorAll('.feature');
            
            if (badge) {
                badge.style.transform = '';
                badge.style.boxShadow = 'var(--shadow-gold)';
            }
            if (title) {
                title.style.color = '';
                title.style.transform = '';
            }
            if (description) {
                description.style.color = '';
            }
            
            features.forEach(feature => {
                feature.style.transform = '';
                feature.style.background = '';
                feature.style.boxShadow = '';
            });
        });
    });

    // ===== EFECTOS DE BOTONES PREMIUM =====
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            // Efecto de pulso mejorado
            this.style.transform = 'translateY(-5px) scale(1.05)';
            this.style.boxShadow = '0 15px 35px rgba(212, 175, 55, 0.4)';
            
            // Agregar efecto de partículas
            createButtonParticles(this);
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });

        // Efecto de click mejorado
        button.addEventListener('click', function(e) {
            // Crear efecto de onda mejorado
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: rippleEffect 0.8s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 800);
        });
    });

    // ===== HEADER SCROLL EFFECT MEJORADO =====
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
            header.style.backdropFilter = 'blur(25px)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.08)';
            header.style.backdropFilter = 'blur(20px)';
        }
        
        // Efecto de ocultar/mostrar header
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // ===== SMOOTH SCROLL MEJORADO =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== BACK TO TOP BUTTON =====
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===== PARALLAX EFFECTS =====
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroPattern = document.querySelector('.hero-pattern');
        const heroGlow = document.querySelector('.hero-glow');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
        
        if (heroPattern) {
            const patternRate = scrolled * 0.3;
            heroPattern.style.transform = `translateY(${patternRate}px) rotate(${patternRate * 0.1}deg)`;
        }
        
        if (heroGlow) {
            const glowRate = scrolled * 0.2;
            heroGlow.style.transform = `translate(-50%, -50%) translateY(${glowRate}px)`;
        }
    });

    // ===== COUNTER ANIMATION =====
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Animar contadores cuando sean visibles
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.textContent);
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('.stat-number').forEach(counter => {
        counterObserver.observe(counter);
    });

    // ===== TOOLTIP AVANZADO =====
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.getAttribute('data-tooltip') || 'Haz clic para acceder';
            tooltip.style.cssText = `
                position: absolute;
                background: linear-gradient(135deg, #2C2C2C, #1A1A1A);
                color: white;
                padding: 12px 16px;
                border-radius: 8px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                opacity: 0;
                transform: translateY(10px);
                transition: all 0.3s ease;
                pointer-events: none;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
                border: 1px solid rgba(212, 175, 55, 0.2);
            `;
            
            this.style.position = 'relative';
            this.appendChild(tooltip);
            
            setTimeout(() => {
                tooltip.style.opacity = '1';
                tooltip.style.transform = 'translateY(0)';
            }, 10);
        });

        button.addEventListener('mouseleave', function() {
            const tooltip = this.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });

    // ===== KEYBOARD NAVIGATION =====
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // ===== LAZY LOADING PARA IMÁGENES =====
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.style.opacity = '0';
                img.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    img.style.opacity = '1';
                    img.style.transform = 'scale(1)';
                }, 100);
                
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // ===== PERFORMANCE OPTIMIZATION =====
    let ticking = false;
    
    function updateOnScroll() {
        // Aquí irían las actualizaciones que dependen del scroll
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    });

    // ===== ERROR HANDLING =====
    window.addEventListener('error', function(e) {
        console.error('Error en la aplicación:', e.error);
        // Comentado para evitar mostrar errores al usuario
        // showNotification('Ha ocurrido un error inesperado', 'error');
    });

    // ===== CONSOLE WELCOME MESSAGE =====
    console.log(`
    🍞 Bienvenido a los Manuales de Panadería Antonella 🍞
    
    Sistema de gestión artesanal con documentación completa.
    
    Desarrollado con ❤️ para la panadería artesanal.
    
    Versión: 2.0 Premium
    `);

    // ===== SCROLL INDICATOR =====
    const scrollIndicator = document.querySelector('.scroll-arrow');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const manualsSection = document.getElementById('manuals');
            if (manualsSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = manualsSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // ===== FEATURE CARDS ANIMATION =====
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(360deg)';
                icon.style.boxShadow = '0 15px 40px rgba(212, 175, 55, 0.6)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = '';
                icon.style.boxShadow = '';
            }
        });
    });

});

// ===== UTILITY FUNCTIONS =====

// Función para crear partículas en botones
function createButtonParticles(button) {
    const rect = button.getBoundingClientRect();
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const angle = (i / particleCount) * Math.PI * 2;
        const distance = 30;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: #D4AF37;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            animation: buttonParticle 0.8s ease-out forwards;
        `;
        
        button.appendChild(particle);
        
        setTimeout(() => {
            particle.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
            particle.style.opacity = '0';
        }, 10);
        
        setTimeout(() => {
            particle.remove();
        }, 800);
    }
}

// Función para agregar efecto de partículas
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(212, 175, 55, ${Math.random() * 0.3 + 0.1});
            border-radius: 50%;
            animation: float ${Math.random() * 4 + 3}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Función para mostrar notificación mejorada
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#D4AF37',
        warning: '#ffc107'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, ${colors[type]}, ${colors[type]}dd);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        font-weight: 500;
        border: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 4000);
}

// Función para agregar efectos de texto
function addTextEffects() {
    const titles = document.querySelectorAll('.manual-title, .section-title');
    
    titles.forEach(title => {
        title.addEventListener('mouseenter', function() {
            this.style.background = 'linear-gradient(135deg, #D4AF37, #B8860B)';
            this.style.webkitBackgroundClip = 'text';
            this.style.webkitTextFillColor = 'transparent';
            this.style.backgroundClip = 'text';
        });
        
        title.addEventListener('mouseleave', function() {
            this.style.background = '';
            this.style.webkitBackgroundClip = '';
            this.style.webkitTextFillColor = '';
            this.style.backgroundClip = '';
        });
    });
}

// Función para agregar efectos de scroll suave
function addSmoothScrollEffects() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Inicializar efectos adicionales
document.addEventListener('DOMContentLoaded', function() {
    addTextEffects();
    addSmoothScrollEffects();
    createParticles();
});

// Exportar funciones para uso global
window.AntonellaUtils = {
    showNotification,
    createParticles,
    createButtonParticles,
    addTextEffects,
    addSmoothScrollEffects
};

// Agregar estilos CSS dinámicos para animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes buttonParticle {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);