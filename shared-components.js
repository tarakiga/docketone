/**
 * Shared Components System for Docket One
 * SEO-Friendly approach with static HTML templates and dynamic enhancements
 */

// Header HTML Template - Use this for static generation or server-side includes
const HEADER_TEMPLATE = `
<header class="header" role="banner">
    <nav class="nav-container" role="navigation" aria-label="Main navigation">
        <div class="nav-brand">
            <a href="/" class="brand-link" aria-label="Docket One Home">
                <span class="brand-icon">🧮</span>
                <span class="brand-text">Docket One</span>
            </a>
        </div>
        
        <div class="nav-menu" id="navMenu">
            <ul class="nav-list">
                <li class="nav-item">
                    <a href="/" class="nav-link" data-page="home">Home</a>
                </li>
                <li class="nav-item dropdown">
                    <button class="nav-link dropdown-toggle" aria-expanded="false" aria-haspopup="true" id="categoriesDropdown">
                        Categories
                        <svg class="dropdown-icon" width="12" height="8" viewBox="0 0 12 8" fill="none">
                            <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                    <ul class="dropdown-menu" aria-labelledby="categoriesDropdown">
                        <li><a href="bigkidmath.html" class="dropdown-link">Big Kid Math</a></li>
                        <li><a href="cipherlab.html" class="dropdown-link">Cipher Lab</a></li>
                        <li><a href="geekgalaxy.html" class="dropdown-link">Geek Galaxy</a></li>
                        <li><a href="lifehacks.html" class="dropdown-link">Life Hacks</a></li>
                        <li><a href="mathmagik.html" class="dropdown-link">Math Magik</a></li>
                        <li><a href="otakuops.html" class="dropdown-link">Otaku Ops</a></li>
                    </ul>
                </li>
                <li class="nav-item">
                    <a href="/contact" class="nav-link" data-page="contact">Contact Us</a>
                </li>
            </ul>
        </div>
        
        <div class="nav-actions">
            <div class="search-container">
                <input type="text" class="search-input" placeholder="Search calculators..." aria-label="Search calculators">
                <button class="search-btn" aria-label="Search">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
                        <path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="2"/>
                    </svg>
                </button>
            </div>
            <button class="mobile-menu-toggle" aria-label="Toggle mobile menu" id="mobileMenuToggle">
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
            </button>
        </div>
    </nav>
</header>`;

// Footer HTML Template - Use this for static generation or server-side includes
const FOOTER_TEMPLATE = `
<footer class="footer" role="contentinfo">
    <div class="container">
        <div class="footer-content">
            <div class="footer-section brand-section">
                <div class="footer-brand">
                    <span class="footer-brand-icon">🧮</span>
                    <span class="footer-brand-text">Docket One</span>
                </div>
                <p class="footer-description">
                    Making life easier with calculators that actually matter. From financial planning to fun calculations, 
                    we provide professional-grade tools for modern life.
                </p>
                <div class="social-links">
                    <a href="#" class="social-link" aria-label="Twitter">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                    </a>
                    <a href="#" class="social-link" aria-label="LinkedIn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                    </a>
                    <a href="#" class="social-link" aria-label="GitHub">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                    </a>
                </div>
            </div>
            
            <div class="footer-section">
                <h4 class="footer-title">Categories</h4>
                <ul class="footer-links">
                    <li><a href="/pages/BigKidMath/" class="footer-link">Big Kid Math</a></li>
                    <li><a href="/pages/CipherLab/" class="footer-link">Cipher Lab</a></li>
                    <li><a href="/pages/GeekGalaxy/" class="footer-link">Geek Galaxy</a></li>
                    <li><a href="/pages/LifeHacks/" class="footer-link">Life Hacks</a></li>
                    <li><a href="/pages/Math_Magik/" class="footer-link">Math Magik</a></li>
                    <li><a href="/pages/Otaku_Ops/" class="footer-link">Otaku Ops</a></li>
                </ul>
            </div>
            
            <div class="footer-section">
                <h4 class="footer-title">Support</h4>
                <ul class="footer-links">
                    <li><a href="/contact" class="footer-link">Contact Us</a></li>
                    <li><a href="/help" class="footer-link">Help Center</a></li>
                    <li><a href="/privacy" class="footer-link">Privacy Policy</a></li>
                    <li><a href="/terms" class="footer-link">Terms of Service</a></li>
                    <li><a href="/accessibility" class="footer-link">Accessibility</a></li>
                </ul>
            </div>
            
            <div class="footer-section newsletter-section">
                <h4 class="footer-title">Stay Updated</h4>
                <p class="newsletter-description">Get the latest calculators and features delivered to your inbox.</p>
                <form class="newsletter-form" id="newsletterForm">
                    <div class="newsletter-input-group">
                        <input type="email" class="newsletter-input" placeholder="Enter your email" required aria-label="Email address">
                        <button type="submit" class="newsletter-btn">Subscribe</button>
                    </div>
                    <p class="newsletter-privacy">We respect your privacy. Unsubscribe at any time.</p>
                </form>
            </div>
        </div>
        
        <div class="footer-bottom">
            <div class="footer-bottom-content">
                <p class="copyright">© 2024 Docket One. All rights reserved.</p>
                <div class="footer-bottom-links">
                    <a href="/sitemap" class="footer-bottom-link">Sitemap</a>
                    <a href="/cookies" class="footer-bottom-link">Cookie Policy</a>
                </div>
            </div>
        </div>
    </div>
</footer>`;

/**
 * Shared Components Class
 * Handles dynamic functionality and enhancements for header/footer
 */
class SharedComponents {
    constructor() {
        this.currentPage = this.detectCurrentPage();
        this.init();
    }

    init() {
        this.initNavigation();
        this.initSearch();
        this.initMobileMenu();
        this.initNewsletter();
        this.setActiveNavigation();
    }

    detectCurrentPage() {
        const path = window.location.pathname;
        if (path === '/' || path === '/index.html') return 'home';
        if (path.includes('/contact')) return 'contact';
        if (path.includes('/BigKidMath')) return 'bigkidmath';
        if (path.includes('/CipherLab')) return 'cipherlab';
        if (path.includes('/GeekGalaxy')) return 'geekgalaxy';
        if (path.includes('/LifeHacks')) return 'lifehacks';
        if (path.includes('/Math_Magik')) return 'mathmagik';
        if (path.includes('/Otaku_Ops')) return 'otakuops';
        return 'other';
    }

    setActiveNavigation() {
        // Remove existing active classes
        document.querySelectorAll('.nav-link.active').forEach(link => {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        });

        // Set active class based on current page
        const activeSelector = `[data-page="${this.currentPage}"]`;
        const activeLink = document.querySelector(activeSelector);
        if (activeLink) {
            activeLink.classList.add('active');
            activeLink.setAttribute('aria-current', 'page');
        }
    }

    initNavigation() {
        const dropdown = document.getElementById('categoriesDropdown');
        const dropdownMenu = dropdown?.nextElementSibling;

        if (dropdown && dropdownMenu) {
            dropdown.addEventListener('click', () => {
                const isExpanded = dropdown.getAttribute('aria-expanded') === 'true';
                dropdown.setAttribute('aria-expanded', !isExpanded);
                dropdownMenu.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target) && !dropdownMenu.contains(e.target)) {
                    dropdown.setAttribute('aria-expanded', 'false');
                    dropdownMenu.classList.remove('show');
                }
            });
        }
    }

    initSearch() {
        const searchInput = document.querySelector('.search-input');
        const searchBtn = document.querySelector('.search-btn');

        if (searchInput && searchBtn) {
            const handleSearch = () => {
                const query = searchInput.value.trim();
                if (query) {
                    // Implement search functionality
                    window.location.href = `/search?q=${encodeURIComponent(query)}`;
                }
            };

            searchBtn.addEventListener('click', handleSearch);
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleSearch();
                }
            });
        }
    }

    initMobileMenu() {
        const mobileToggle = document.getElementById('mobileMenuToggle');
        const navMenu = document.getElementById('navMenu');

        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('mobile-active');
                mobileToggle.classList.toggle('active');
                
                // Update aria-expanded
                const isExpanded = navMenu.classList.contains('mobile-active');
                mobileToggle.setAttribute('aria-expanded', isExpanded);
            });
        }
    }

    initNewsletter() {
        const newsletterForm = document.getElementById('newsletterForm');
        
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = newsletterForm.querySelector('.newsletter-input').value;
                
                // Implement newsletter subscription
                console.log('Newsletter subscription:', email);
                
                // Show success message (implement your own notification system)
                alert('Thank you for subscribing!');
                newsletterForm.reset();
            });
        }
    }

    // Static method to inject components (fallback for dynamic loading)
    static injectHeader(containerId = 'header-container') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = HEADER_TEMPLATE;
            new SharedComponents();
        }
    }

    static injectFooter(containerId = 'footer-container') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = FOOTER_TEMPLATE;
        }
    }
}

// Auto-initialize if components are already in DOM
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.header') || document.querySelector('.footer')) {
        new SharedComponents();
    }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SharedComponents, HEADER_TEMPLATE, FOOTER_TEMPLATE };
}