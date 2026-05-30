// ============================================
// KNOWN ORGANIC BEAUTY - DISTRIBUTOR MODEL
// JAVASCRIPT
// ============================================

// ===== LOADING SCREEN =====
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 2500);
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById('navToggle');
const mobileClose = document.getElementById('mobileClose');
const mobileNav = document.getElementById('mobileNav');
const mobileOverlay = document.getElementById('mobileOverlay');

function toggleMobileMenu() {
    mobileNav.classList.toggle('open');
    mobileOverlay.classList.toggle('open');
}

navToggle.addEventListener('click', toggleMobileMenu);
mobileClose.addEventListener('click', toggleMobileMenu);
mobileOverlay.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-links a').forEach(function(link) {
    link.addEventListener('click', toggleMobileMenu);
});

// ===== SCROLL REVEAL ANIMATION =====
const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.reveal').forEach(function(element) {
    revealObserver.observe(element);
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your inquiry! Our partnership team will contact you within 24 hours with a customized wholesale quote.');
    this.reset();
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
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

// ===== CART COUNTER (DEMO) =====
let cartCount = 0;
document.querySelectorAll('.p-cart, .nav-cta, .mobile-shop').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
        if (this.classList.contains('p-cart') || this.classList.contains('nav-cta') || this.classList.contains('mobile-shop')) {
            cartCount++;
            document.querySelector('.cart-count').textContent = cartCount;
            document.querySelector('.cart-badge').textContent = cartCount;
            // Add a subtle animation
            const cartBadge = document.querySelector('.cart-count');
            const topBadge = document.querySelector('.cart-badge');
            cartBadge.style.transform = 'scale(1.3)';
            topBadge.style.transform = 'scale(1.3)';
            setTimeout(function() {
                cartBadge.style.transform = 'scale(1)';
                topBadge.style.transform = 'scale(1)';
            }, 200);
        }
    });
});

// ===== WISHLIST TOGGLE =====
document.querySelectorAll('.p-wish').forEach(function(btn) {
    btn.addEventListener('click', function() {
        const icon = this.querySelector('i');
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            this.style.background = '#c9a96e';
            this.style.color = '#fff';
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            this.style.background = '#fff';
            this.style.color = '#1a3329';
        }
    });
});

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(function(b) {
            b.classList.remove('active');
        });
        this.classList.add('active');
    });
});

// ===== SEARCH BAR =====
document.querySelector('.nav-search-bar button').addEventListener('click', function() {
    const query = document.querySelector('.nav-search-bar input').value;
    if (query.trim()) {
        alert('Searching for: "' + query + '" — This would show results from our catalog of 500+ products.');
    } else {
        document.querySelector('.nav-search-bar input').focus();
    }
});

document.querySelector('.nav-search-bar input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.querySelector('.nav-search-bar button').click();
    }
});

// ===== BRAND LINK ALERTS =====
document.querySelectorAll('.brand-link').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Brand catalog coming soon! Browse our full product catalog below.');
    });
});

// ===== PRODUCT VIEW BUTTON =====
document.querySelectorAll('.p-view').forEach(function(btn) {
    btn.addEventListener('click', function() {
        alert('Product details modal would open here with full specifications, wholesale pricing tiers, and ordering options.');
    });
});