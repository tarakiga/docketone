// Premium Category Template JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initSmoothScrolling();
    initScrollAnimations();
    initNavbarEffects();
    initCalculatorCards();
    initFloatingElements();
    initParallaxEffects();
});

// Smooth scrolling functionality
function initSmoothScrolling() {
    // Scroll to calculators section
    window.scrollToCalculators = function() {
        const calculatorsSection = document.getElementById('calculators');
        if (calculatorsSection) {
            calculatorsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    // Handle all smooth scroll links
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
}

// Scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.calculator-card, .feature-item, .visual-item, .stat-item'
    );
    
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .animate-on-scroll.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .calculator-card.animate-on-scroll {
            transition-delay: 0.1s;
        }
        
        .calculator-card:nth-child(2).animate-on-scroll {
            transition-delay: 0.2s;
        }
        
        .calculator-card:nth-child(3).animate-on-scroll {
            transition-delay: 0.3s;
        }
        
        .feature-item:nth-child(1).animate-on-scroll {
            transition-delay: 0.1s;
        }
        
        .feature-item:nth-child(2).animate-on-scroll {
            transition-delay: 0.2s;
        }
        
        .feature-item:nth-child(3).animate-on-scroll {
            transition-delay: 0.3s;
        }
        
        .feature-item:nth-child(4).animate-on-scroll {
            transition-delay: 0.4s;
        }
    `;
    document.head.appendChild(style);
}

// Navbar scroll effects
function initNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        // Add/remove scrolled class for styling
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    });

    // Add scrolled navbar styles
    const navStyle = document.createElement('style');
    navStyle.textContent = `
        .navbar {
            transition: all 0.3s ease;
        }
        
        .navbar.scrolled {
            background: rgba(255, 255, 255, 0.98);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
    `;
    document.head.appendChild(navStyle);
}

// Calculator card interactions
function initCalculatorCards() {
    const cards = document.querySelectorAll('.calculator-card');
    
    cards.forEach(card => {
        // Add hover sound effect (optional)
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });

        // Add click ripple effect
        card.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: radial-gradient(circle, rgba(103, 126, 234, 0.3) 0%, transparent 70%);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 1;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
}

// Floating elements animation
function initFloatingElements() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        // Add random floating animation variations
        const randomDelay = Math.random() * 2;
        const randomDuration = 4 + Math.random() * 4;
        
        card.style.animationDelay = `${randomDelay}s`;
        card.style.animationDuration = `${randomDuration}s`;
        
        // Add mouse interaction
        card.addEventListener('mouseenter', () => {
            card.style.animationPlayState = 'paused';
            card.style.transform = 'translateY(-10px) scale(1.1) rotate(5deg)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.animationPlayState = 'running';
            card.style.transform = '';
        });
    });
}

// Parallax scrolling effects
function initParallaxEffects() {
    const heroPattern = document.querySelector('.hero-pattern');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax for hero pattern
        if (heroPattern) {
            heroPattern.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
        
        // Parallax for floating cards
        floatingCards.forEach((card, index) => {
            const cardRate = scrolled * (-0.2 - index * 0.1);
            card.style.transform = `translate3d(0, ${cardRate}px, 0)`;
        });
    });
}

// Utility function to create calculator cards dynamically
function createCalculatorCard(calculator) {
    return `
        <div class="calculator-card animate-on-scroll">
            <div class="card-header">
                <div class="card-icon">${calculator.emoji}</div>
                ${calculator.isNew ? '<div class="card-badge">New</div>' : ''}
                ${calculator.isPopular ? '<div class="card-badge" style="background: var(--success-gradient);">Popular</div>' : ''}
            </div>
            <div class="card-content">
                <h3 class="card-title">${calculator.title}</h3>
                <p class="card-description">${calculator.description}</p>
                <div class="card-tags">
                    ${calculator.tags ? calculator.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : ''}
                </div>
            </div>
            <div class="card-footer">
                <button class="btn btn-card" onclick="window.open('${calculator.url}', '_blank')">
                    <span class="btn-text">Calculate Now</span>
                    <span class="btn-arrow">→</span>
                </button>
            </div>
        </div>
    `;
}

// Function to populate calculators (to be called with actual data)
function populateCalculators(calculators) {
    const grid = document.querySelector('.calculators-grid');
    if (grid && calculators) {
        grid.innerHTML = calculators.map(calc => createCalculatorCard(calc)).join('');
        
        // Re-initialize animations for new cards
        const newCards = grid.querySelectorAll('.calculator-card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });
        
        newCards.forEach(card => observer.observe(card));
    }
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
const throttledScroll = throttle(() => {
    // Scroll-based animations can be added here
}, 16); // ~60fps

window.addEventListener('scroll', throttledScroll);

// Expose utility functions globally
window.CategoryTemplate = {
    populateCalculators,
    createCalculatorCard,
    scrollToCalculators: window.scrollToCalculators
};