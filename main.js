/**
 * SKILA par Wheli So - Boutique de Luxe
 * JavaScript vanilla - Logique d'interaction
 * ============================================
 */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION
    // ============================================

    /**
     * Numéro WhatsApp au format international (sans le "+")
     * Contact : +225 07 06 58 50 60
     */
    const WHATSAPP_PHONE = '2250706585060';

    // ============================================
    // UTILITAIRES
    // ============================================

    /**
     * Formate un prix avec des espaces pour les milliers
     * @param {string|number} price - Prix à formater
     * @returns {string} Prix formaté
     */
    function formatPrice(price) {
        if (!price) return '0';
        const numPrice = parseInt(String(price).replace(/\s/g, ''), 10);
        return numPrice.toLocaleString('fr-FR');
    }

    // ============================================
    // FONCTIONS WHATSAPP
    // ============================================

    /**
     * Ouvre WhatsApp avec un message pré-rempli pour commander un produit
     * @param {string} productName - Nom de l'écharpe
     * @param {string|number} price - Prix en FCFA
     */
    function sendWhatsApp(productName, price) {
        if (!productName) {
            console.warn('sendWhatsApp: productName est requis');
            return;
        }

        const formattedPrice = formatPrice(price);
        
        const message = `Bonjour Wheli So 👋

Je suis intéressé(e) par l'écharpe : ${productName}, au prix de ${formattedPrice} FCFA.

Pouvez-vous me donner plus de détails (disponibilité, couleurs, modalités de paiement et de livraison) ?

Merci 🌸`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    }

    /**
     * Ouvre WhatsApp avec un message général (sans produit spécifique)
     */
    function sendGeneralWhatsApp() {
        const message = `Bonjour Wheli So 👋

Je découvre votre collection d'écharpes en soie et je souhaite avoir plus d'informations (modèles, prix, disponibilité, conseils personnalisés).

Merci 🌸`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    }

    // ============================================
    // NAVIGATION MOBILE
    // ============================================

    /**
     * Initialise le menu mobile hamburger
     */
    function initMobileNav() {
        const navToggle = document.querySelector('.nav-toggle');
        const nav = document.querySelector('.nav');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (!navToggle || !nav) return;
        
        function closeMenu() {
            nav.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
        
        function openMenu() {
            nav.classList.add('active');
            navToggle.classList.add('active');
            navToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }
        
        navToggle.addEventListener('click', function() {
            if (nav.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        
        navLinks.forEach(function(link) {
            link.addEventListener('click', closeMenu);
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                closeMenu();
            }
        });
        
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && nav.classList.contains('active')) {
                closeMenu();
            }
        });
    }

    // ============================================
    // BOUTONS WHATSAPP
    // ============================================

    /**
     * Initialise les boutons WhatsApp des produits
     */
    function initProductWhatsAppButtons() {
        const productButtons = document.querySelectorAll('[data-product][data-price]');
        
        productButtons.forEach(function(button) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const productName = this.getAttribute('data-product');
                const price = this.getAttribute('data-price');
                
                if (productName && price) {
                    sendWhatsApp(productName, price);
                }
            });
        });
    }

    /**
     * Initialise les boutons WhatsApp généraux
     */
    function initGeneralWhatsAppButtons() {
        const generalButtonIds = [
            'btn-whatsapp-hero',
            'btn-whatsapp-general',
            'nav-whatsapp'
        ];
        
        generalButtonIds.forEach(function(id) {
            const button = document.getElementById(id);
            if (button) {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    sendGeneralWhatsApp();
                });
            }
        });
    }

    // ============================================
    // FOOTER - ANNÉE DYNAMIQUE
    // ============================================

    /**
     * Met à jour l'année dans le footer
     */
    function updateFooterYear() {
        const yearElement = document.getElementById('current-year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    // ============================================
    // SMOOTH SCROLL
    // ============================================

    /**
     * Initialise le scroll fluide avec offset pour le header sticky
     */
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 80;
        
        links.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href === '#' || !href) return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = targetPosition - headerHeight - 24;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============================================
    // ANIMATIONS AU SCROLL
    // ============================================

    /**
     * Ajoute des animations au scroll avec IntersectionObserver
     */
    function initScrollAnimations() {
        if (!('IntersectionObserver' in window)) return;
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        const animatedElements = document.querySelectorAll('.product-card, .step-card');
        
        animatedElements.forEach(function(el, index) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease ' + (index * 0.05) + 's, transform 0.5s ease ' + (index * 0.05) + 's';
            observer.observe(el);
        });
    }

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================

    /**
     * Ajoute un effet au header lors du scroll
     */
    function initHeaderScrollEffect() {
        const header = document.querySelector('.header');
        if (!header) return;
        
        let ticking = false;
        
        function updateHeader() {
            const scrollY = window.pageYOffset;
            
            if (scrollY > 50) {
                header.style.boxShadow = '0 4px 20px rgba(45, 42, 38, 0.08)';
            } else {
                header.style.boxShadow = 'none';
            }
            
            ticking = false;
        }
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });
    }

    // ============================================
    // PRODUCT CARDS HOVER EFFECT
    // ============================================

    /**
     * Ajoute des effets au survol des cartes produits
     */
    function initProductCardEffects() {
        const productImages = document.querySelectorAll('.product-image');
        
        productImages.forEach(function(image) {
            image.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.02)';
                this.style.transition = 'transform 0.4s ease';
            });
            
            image.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });
    }

    // ============================================
    // INITIALISATION
    // ============================================

    /**
     * Fonction d'initialisation principale
     */
    function init() {
        initMobileNav();
        initProductWhatsAppButtons();
        initGeneralWhatsAppButtons();
        updateFooterYear();
        initSmoothScroll();
        initScrollAnimations();
        initHeaderScrollEffect();
        initProductCardEffects();
    }

    // Lancer l'initialisation quand le DOM est prêt
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
