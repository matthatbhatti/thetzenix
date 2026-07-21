// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Service Detail Data
const servicesData = {
    'E-commerce Account Management': {
        category: 'Inventory, SEO, Order Processing',
        image: './pictures/custom-k-itchens.png',
        description: 'Complete management of your e-commerce operations across Amazon, eBay, and Shopify to maximize revenue and streamline logistics.',
        features: ['Inventory & stock management', 'Store SEO & optimization', 'Order fulfillment processing', 'Account health monitoring', 'PPC & marketing management', 'Performance analytics']
    },
    'Mobile App Development': {
        category: 'Native and cross-platform mobile applications',
        image: './pictures/shoes-rosy-three.png',
        description: 'End-to-end mobile development on iOS and Android with excellent user experiences and app store delivery.',
        features: ['React Native & Flutter', 'App Store and Play Store launch', 'Offline support', 'Push notifications', 'In-app analytics', 'Cross-device testing']
    },
    'Wordpress Development': {
        category: 'Custom themes, plugins, business sites',
        image: './pictures/exelictech-one.png',
        description: 'Professional WordPress development from simple business websites to complex dynamic portals with custom functionality.',
        features: ['Custom theme development', 'Plugin integration & dev', 'Page builder expertise', 'Speed optimization', 'Security hardening', 'Responsive design']
    },
    'AI & Machine Learning': {
        category: 'AI models, data science, automation',
        image: './pictures/ed-pay-kappa.png',
        description: 'Machine learning solutions for predictive insights, computer vision, NLP, and intelligent automation.',
        features: ['Model training & tuning', 'MLOps pipelines', 'Data engineering', 'Predictive analytics', 'NLP chatbots', 'Image recognition']
    },
    'UI/UX Design': {
        category: 'User research, wireframing, visual design',
        image: './pictures/kitchen-craft-six.png',
        description: 'User-centric design solutions that combine stunning visual aesthetics with intuitive functionality for digital products.',
        features: ['Wireframing & prototyping', 'User research & personas', 'Visual interface design', 'Interaction design', 'Design system creation', 'Usability testing']
    },
    'Website Modification': {
        category: 'Refactoring, feature updates, modernization',
        image: './pictures/restaurant-swart-three.png',
        description: 'Modernizing and updating existing websites with expert refactoring, new features, and performance enhancements.',
        features: ['UI/UX refactoring', 'Legacy code modernization', 'New feature integration', 'Performance tuning', 'Bug fixing & maintenance', 'Database optimization']
    }
};

// Case Study Project Data
const projectsData = {
    '1': {
        title: 'Custom Kitchens',
        category: 'Website',
        image: './pictures/custom-k-itchens.png',
        liveLink: 'https://custom-k-itchens.vercel.app/',
        stats: [
            { icon: 'fas fa-check-circle', label: 'Live Deployed', value: '' },
            { icon: 'fas fa-star', label: 'Premium Design', value: '' },
            { icon: 'fas fa-mobile-alt', label: 'Fully Responsive', value: '' }
        ],
        description: 'A modern, responsive kitchen design showcase website built with Next.js. Features elegant UI components, seamless navigation, and optimized performance for an exceptional browsing experience.',
        features: [
            'Responsive design across all devices',
            'Modern UI with smooth animations',
            'Optimized image loading and performance',
            'SEO-friendly architecture',
            'Clean and maintainable codebase',
            'Cross-browser compatibility'
        ],
        tech: ['Next.js', 'React', 'CSS3', 'Vercel'],
        results: [
            { metric: 'Page Speed', value: '95+' },
            { metric: 'Responsive Score', value: '100%' },
            { metric: 'Uptime', value: '99.9%' }
        ]
    },
    '2': {
        title: 'Shoes Store',
        category: 'E-commerce',
        image: './pictures/shoes-rosy-three.png',
        liveLink: 'https://shoes-rosy-three.vercel.app/',
        stats: [
            { icon: 'fas fa-shopping-cart', label: 'E-commerce Ready', value: '' },
            { icon: 'fas fa-star', label: 'Modern UI', value: '' },
            { icon: 'fas fa-palette', label: 'Tailwind Styled', value: '' }
        ],
        description: 'A stylish and fully responsive shoe e-commerce store built with React and Tailwind CSS. Features a clean product catalog, intuitive navigation, and modern design patterns.',
        features: [
            'Product catalog with grid layout',
            'Responsive shopping experience',
            'Modern Tailwind CSS styling',
            'Smooth page transitions',
            'Mobile-first design approach',
            'Fast loading performance'
        ],
        tech: ['React', 'Tailwind CSS', 'JavaScript', 'Vercel'],
        results: [
            { metric: 'Load Time', value: '< 1.5s' },
            { metric: 'Mobile Score', value: '96+' },
            { metric: 'UI Consistency', value: '100%' }
        ]
    },
    '3': {
        title: 'ExelicTech',
        category: 'Website',
        image: './pictures/exelictech-one.png',
        liveLink: 'https://exelictech-one.vercel.app/',
        stats: [
            { icon: 'fas fa-laptop-code', label: 'Corporate Site', value: '' },
            { icon: 'fas fa-star', label: 'Professional', value: '' },
            { icon: 'fas fa-rocket', label: 'Fast Performance', value: '' }
        ],
        description: 'A professional technology company website built with Next.js. Showcases company services, solutions, and portfolio with a clean corporate design.',
        features: [
            'Professional corporate layout',
            'Services and solutions showcase',
            'Contact and inquiry sections',
            'Optimized for search engines',
            'Fast page loads with SSR',
            'Clean typography and spacing'
        ],
        tech: ['Next.js', 'React', 'CSS3', 'Vercel'],
        results: [
            { metric: 'SEO Score', value: '98' },
            { metric: 'Accessibility', value: '95' },
            { metric: 'Performance', value: '97' }
        ]
    },
    '4': {
        title: 'EdPay',
        category: 'FinTech',
        image: './pictures/ed-pay-kappa.png',
        liveLink: 'https://ed-pay-kappa.vercel.app/',
        stats: [
            { icon: 'fas fa-credit-card', label: 'Payment Solution', value: '' },
            { icon: 'fas fa-shield-alt', label: 'Secure Design', value: '' },
            { icon: 'fas fa-bolt', label: 'Fast Interface', value: '' }
        ],
        description: 'A sleek and modern payment solution interface designed for seamless financial transactions. Built with React for a smooth, app-like experience.',
        features: [
            'Clean payment interface design',
            'Responsive transaction views',
            'Modern card UI components',
            'Intuitive user flow',
            'Secure design patterns',
            'Cross-platform compatibility'
        ],
        tech: ['React', 'JavaScript', 'CSS3', 'Vercel'],
        results: [
            { metric: 'UI Score', value: '94' },
            { metric: 'UX Rating', value: '4.8/5' },
            { metric: 'Load Speed', value: '< 1s' }
        ]
    },
    '5': {
        title: 'KitchenCraft',
        category: 'Website',
        image: './pictures/kitchen-craft-six.png',
        liveLink: 'https://kitchen-craft-six.vercel.app/',
        stats: [
            { icon: 'fas fa-utensils', label: 'Food & Design', value: '' },
            { icon: 'fas fa-star', label: 'Creative', value: '' },
            { icon: 'fas fa-images', label: 'Visual Rich', value: '' }
        ],
        description: 'A beautifully designed kitchen craft and recipe platform with engaging visual presentation. Built with Next.js for optimal performance and SEO.',
        features: [
            'Stunning visual gallery layout',
            'Recipe and craft showcase',
            'Responsive image grid',
            'Smooth scroll animations',
            'Mobile-optimized experience',
            'Fast SSR pages'
        ],
        tech: ['Next.js', 'React', 'CSS3', 'Vercel'],
        results: [
            { metric: 'Visual Score', value: '96' },
            { metric: 'Responsive', value: '100%' },
            { metric: 'SEO Score', value: '94' }
        ]
    },
    '6': {
        title: 'Acrylic Works',
        category: 'Website',
        image: './pictures/acrylic-work-lnga.png',
        liveLink: 'https://acrylic-work-lnga.vercel.app/',
        stats: [
            { icon: 'fas fa-palette', label: 'Art Gallery', value: '' },
            { icon: 'fas fa-star', label: 'Stunning Visuals', value: '' },
            { icon: 'fas fa-expand', label: 'Full Gallery', value: '' }
        ],
        description: 'An elegant acrylic artwork showcase website featuring a gallery of stunning artistic creations. Designed to highlight artwork with a minimalist, focused layout.',
        features: [
            'Beautiful artwork gallery display',
            'Minimalist and focused design',
            'High-quality image presentation',
            'Smooth browsing experience',
            'Mobile-friendly gallery views',
            'Fast image loading optimization'
        ],
        tech: ['React', 'CSS3', 'JavaScript', 'Vercel'],
        results: [
            { metric: 'Visual Appeal', value: '98%' },
            { metric: 'Gallery Speed', value: '< 2s' },
            { metric: 'User Rating', value: '4.9/5' }
        ]
    },
    '7': {
        title: 'Restaurant',
        category: 'Website',
        image: './pictures/restaurant-swart-three.png',
        liveLink: 'https://restaurant-swart-three.vercel.app/',
        stats: [
            { icon: 'fas fa-store', label: 'Restaurant', value: '' },
            { icon: 'fas fa-star', label: 'Elegant Design', value: '' },
            { icon: 'fas fa-utensils', label: 'Menu Showcase', value: '' }
        ],
        description: 'A sophisticated restaurant website built with Next.js and Tailwind CSS. Features menu showcase, ambiance presentation, and elegant visual design for a premium dining experience online.',
        features: [
            'Elegant menu presentation layout',
            'Restaurant ambiance gallery',
            'Reservation call-to-action',
            'Responsive across all devices',
            'Modern Tailwind CSS styling',
            'SEO-optimized pages'
        ],
        tech: ['Next.js', 'Tailwind CSS', 'React', 'Vercel'],
        results: [
            { metric: 'Design Quality', value: '97%' },
            { metric: 'Load Speed', value: '< 1.2s' },
            { metric: 'Mobile Ready', value: '100%' }
        ]
    }
};

// DOM Elements
const loader = document.getElementById('loader');
const header = document.querySelector('.header');
const navMenu = document.querySelector('.nav-menu');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('backToTop');
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const testimonialItems = document.querySelectorAll('.testimonial-item');
const testimonialControls = document.querySelectorAll('.testimonial-control');
const testimonialIndicators = document.querySelectorAll('.indicator');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const statNumbers = document.querySelectorAll('.stat-number');
const caseStudyModal = document.getElementById('caseStudyModal');
const closeModalBtn = document.querySelector('.close-modal');
const caseStudyBtns = document.querySelectorAll('.case-study-btn');
const serviceDetailModal = document.getElementById('serviceDetailModal');
const scrollLinks = document.querySelectorAll('.scroll-link');
const closeServiceModalBtn = document.querySelector('.close-service-modal');
const serviceDetailBtns = document.querySelectorAll('.service-detail-btn');

function debounce(fn, delay = 100) {
    let timeoutId;
    return (...args) => {
        window.clearTimeout(timeoutId);
        timeoutId = window.setTimeout(() => fn(...args), delay);
    };
}

function hideLoader() {
    if (loader) {
        loader.classList.add('hidden');
    }
}

// Global Page Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Components
    try {
        initCaseStudyModal();
        initServiceDetailModal();
        initTooltips();
        initStatCounters();
        
        // Update footer year
        const yearSpan = document.getElementById('currentYear');
        if (yearSpan) yearSpan.textContent = new Date().getFullYear();
        
        // Smooth reveal animation for sections
        initSectionAnimations();
        initScrollLinks();
    } catch (e) {
        console.error('Initialization error:', e);
    }
    hideLoader();
});

// Service Detail Modal Functions
function initServiceDetailModal() {
    if (!serviceDetailModal || !closeServiceModalBtn) return;

    closeServiceModalBtn.addEventListener('click', closeServiceModal);

    serviceDetailModal.addEventListener('click', (e) => {
        if (e.target === serviceDetailModal) {
            closeServiceModal();
        }
    });

    serviceDetailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.service-card');
            if (!card) return;
            const title = card.querySelector('.service-title')?.textContent.trim();
            if (title && servicesData[title]) {
                openServiceDetail(title);
            }
        });
    });
}

function openServiceDetail(serviceTitle) {
    const service = servicesData[serviceTitle];
    if (!service) return;
    document.getElementById('serviceDetailImage').src = service.image;
    document.getElementById('serviceDetailTitle').textContent = serviceTitle;
    document.getElementById('serviceDetailCategory').textContent = service.category;
    document.getElementById('serviceDetailDescription').textContent = service.description;
    const featuresContainer = document.getElementById('serviceDetailFeatures');
    featuresContainer.innerHTML = service.features.map(f => `<li><i class="fas fa-check" style="color: var(--success-color);"></i> ${f}</li>`).join('');
    serviceDetailModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
    serviceDetailModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Case Study Modal Functions
function initCaseStudyModal() {
    // Close button click
    closeModalBtn.addEventListener('click', closeModal);
    
    // Modal background click
    caseStudyModal.addEventListener('click', (e) => {
        if (e.target === caseStudyModal) {
            closeModal();
        }
    });
    
    // Case Study buttons
    caseStudyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const projectItem = btn.closest('.portfolio-item');
            const projectId = projectItem.getAttribute('data-project-id');
            
            if (projectId && projectsData[projectId]) {
                openCaseStudy(projectId);
            }
        });
    });

    const modalContactBtn = document.getElementById('modalContactBtn');
    if (modalContactBtn) {
        modalContactBtn.addEventListener('click', closeModal);
    }
}

function openCaseStudy(projectId) {
    const project = projectsData[projectId];
    
    if (!project) return;
    
    // Update modal content
    document.getElementById('caseStudyImage').src = project.image;
    document.getElementById('caseStudyTitle').textContent = project.title;
    document.getElementById('caseStudyCategory').textContent = project.category;
    document.getElementById('caseStudyDescription').textContent = project.description;
    
    // Stats
    const statsContainer = document.getElementById('caseStudyStats');
    statsContainer.innerHTML = project.stats.map(stat => 
        `<span><i class="${stat.icon}"></i> ${stat.label}</span>`
    ).join('');
    
    // Features
    const featuresContainer = document.getElementById('caseStudyFeatures');
    featuresContainer.innerHTML = project.features.map(feature => 
        `<li style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; color: var(--text-secondary);">
            <i class="fas fa-check-circle" style="color: var(--success-color); flex-shrink: 0;"></i>
            ${feature}
        </li>`
    ).join('');
    
    // Tech Stack
    const techContainer = document.getElementById('caseStudyTech');
    techContainer.innerHTML = project.tech.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');
    
    // Results
    const resultsContainer = document.getElementById('caseStudyResults');
    resultsContainer.innerHTML = project.results.map(result => 
        `<div style="margin-bottom: 1rem;">
            <div style="font-size: 1.5rem; font-weight: 700; color: var(--secondary-color);">${result.value}</div>
            <div style="color: var(--text-secondary); font-size: 0.875rem;">${result.metric}</div>
        </div>`
    ).join('');
    
    // Live Link
    const liveLinkBtn = document.getElementById('modalLiveLinkBtn');
    if (project.liveLink) {
        liveLinkBtn.href = project.liveLink;
        liveLinkBtn.style.display = 'inline-flex';
    } else {
        liveLinkBtn.style.display = 'none';
    }
    
    // Show modal
    caseStudyModal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    caseStudyModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && caseStudyModal.classList.contains('show')) {
        closeModal();
    }
});

// Mobile Menu Toggle
if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active', isActive);
        menuToggle.setAttribute('aria-expanded', isActive);
    });
}

// Close Mobile Menu When Link is Clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

// Smooth Scrolling for Navigation Links
function initScrollLinks() {
    scrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // 80px header offset
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Back to Top Button
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Counter Animation
function initStatCounters() {
    const observerOptions = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const targetStr = entry.target.getAttribute('data-count');
                animateCounter(entry.target, targetStr);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, targetStr) {
    const target = parseInt(targetStr);
    const suffix = targetStr.replace(/[0-9]/g, '');
    let current = 0;
    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    const increment = target / totalFrames;
    
    let frame = 0;
    const timer = setInterval(() => {
        frame++;
        current += increment;
        if (frame >= totalFrames) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, frameRate);
}

// Portfolio Filtering - Removed

// Testimonial Slider
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialItems.forEach(item => item.classList.remove('active'));
    testimonialIndicators.forEach(indicator => indicator.classList.remove('active'));
    
    testimonialItems[index].classList.add('active');
    testimonialIndicators[index].classList.add('active');
    currentTestimonial = index;
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
    showTestimonial(currentTestimonial);
}

testimonialControls.forEach(control => {
    control.addEventListener('click', () => {
        if (control.classList.contains('next')) {
            nextTestimonial();
        } else {
            prevTestimonial();
        }
    });
});

testimonialIndicators.forEach(indicator => {
    indicator.addEventListener('click', () => {
        const index = parseInt(indicator.getAttribute('data-index'));
        showTestimonial(index);
    });
});

// Auto-rotate Testimonials with Reset on Interaction
let testimonialInterval = setInterval(nextTestimonial, 5000);

function resetTestimonialTimer() {
    clearInterval(testimonialInterval);
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

testimonialControls.forEach(control => {
    control.addEventListener('click', resetTestimonialTimer);
});

testimonialIndicators.forEach(indicator => {
    indicator.addEventListener('click', resetTestimonialTimer);
});

// Contact Form Submission
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const button = contactForm.querySelector('button[type="submit"]');
        const originalText = button.innerHTML;
        button.innerHTML = 'Sending...';
        button.disabled = true;

        const formData = new FormData(contactForm);

        try {
            // Assuming your backend is running on localhost:8000
            const response = await fetch('http://127.0.0.1:8000/send-message', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (response.ok && result.success) {
                showFormMessage(result.message, 'success');
                contactForm.reset();
                // Optionally, you could offer the WhatsApp link now
                // For example: showFormMessage(`${result.message} <a href="${result.whatsapp_link}" target="_blank">Contact us on WhatsApp!</a>`, 'success');
            } else {
                // Handle backend validation errors or other issues
                showFormMessage(result.message || 'An error occurred. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showFormMessage('Could not connect to the server. Please try again later.', 'error');
        } finally {
            button.innerHTML = originalText;
            button.disabled = false;
        }
    });
}

function showFormMessage(message, type) {
    formMessage.innerHTML = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 8000);
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        heroParticles.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect to portfolio items
portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.zIndex = '1';
    });
});

// Initialize Tooltips
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = element.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);
            
            const rect = element.getBoundingClientRect();
            const scrollY = window.pageYOffset || document.documentElement.scrollTop;
            const scrollX = window.pageXOffset || document.documentElement.scrollLeft;
            
            tooltip.style.left = rect.left + scrollX + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top + scrollY - tooltip.offsetHeight - 10 + 'px';
            
            element.addEventListener('mouseleave', () => {
                tooltip.remove();
            }, { once: true });
        });
    });
}

// Section Reveal Animation
function initSectionAnimations() {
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
    
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
}

// Unified Keyboard Listener
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (navMenu && navMenu.classList.contains('active')) {
            menuToggle.click(); // Simulate a click to properly close and update aria attributes
        }
        if (caseStudyModal && caseStudyModal.classList.contains('show')) {
            closeModal();
        }
        if (serviceDetailModal && serviceDetailModal.classList.contains('show')) {
            closeServiceModal();
        }
    }
});

// Unified Scroll Handler
window.addEventListener('scroll', debounce(() => {
    const scrolled = window.pageYOffset;

    // Header Scroll Effect
    if (scrolled > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Show/Hide Back to Top Button
    if (scrolled > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }

    // Parallax Effect for Hero Section
    const heroParticles = document.querySelector('.hero-particles');
    if (heroParticles) {
        heroParticles.style.transform = `translateY(${scrolled * 0.4}px)`;
    }
}, 10));
