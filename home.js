/**
 * OAKTON FOOT & ANKLE CENTER - WIX VELO CODE
 * Main Page Code (Home Page)
 * 
 * This file contains all the client-side JavaScript for the homepage
 * including smooth scrolling, form handling, animations, and tracking
 */

import wixWindow from 'wix-window';
import wixLocation from 'wix-location';
import wixSeoFrontend from 'wix-seo-frontend';
import { timeline } from 'wix-animations';

// ==================== PAGE INITIALIZATION ====================

$w.onReady(function () {
    console.log('Page loaded successfully');
    
    // Initialize all features
    initializeSmoothScrolling();
    initializeHeaderScroll();
    initializeContactForm();
    initializeAppointmentButtons();
    initializeAnimations();
    initializeAnalytics();
    setupSEO();
    
    // Track page view
    trackPageView();
});

// ==================== SMOOTH SCROLLING ====================

function initializeSmoothScrolling() {
    // Get all navigation buttons
    const navButtons = [
        '#btnNavHome',
        '#btnNavAbout', 
        '#btnNavDoctors',
        '#btnNavServices',
        '#btnNavContact'
    ];
    
    // Set up click handlers for each navigation button
    navButtons.forEach(buttonId => {
        if ($w(buttonId)) {
            $w(buttonId).onClick(() => {
                const targetId = getTargetSection(buttonId);
                scrollToSection(targetId);
                
                // Track navigation click
                trackEvent('Navigation', 'Click', buttonId);
            });
        }
    });
    
    // Handle mobile menu if exists
    if ($w('#mobileMenu')) {
        setupMobileMenu();
    }
}

function getTargetSection(buttonId) {
    const sectionMap = {
        '#btnNavHome': '#heroSection',
        '#btnNavAbout': '#aboutSection',
        '#btnNavDoctors': '#doctorsSection',
        '#btnNavServices': '#servicesSection',
        '#btnNavContact': '#contactSection'
    };
    return sectionMap[buttonId] || '#heroSection';
}

function scrollToSection(sectionId) {
    if ($w(sectionId)) {
        $w(sectionId).scrollTo()
            .then(() => {
                console.log(`Scrolled to ${sectionId}`);
            })
            .catch(err => {
                console.error('Scroll error:', err);
            });
    }
}

// ==================== HEADER SCROLL EFFECT ====================

function initializeHeaderScroll() {
    let lastScrollY = 0;
    
    $w('#mainPage').onViewportEnter(() => {
        wixWindow.trackPageScroll((scrollY) => {
            const header = $w('#header');
            
            if (scrollY > 20) {
                // Scrolled - add solid background and shadow
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                header.style.borderBottom = '1px solid rgba(221, 227, 217, 0.8)';
            } else {
                // At top - transparent background
                header.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
                header.style.borderBottom = '1px solid rgba(221, 227, 217, 0.5)';
            }
            
            lastScrollY = scrollY;
        });
    });
}

// ==================== CONTACT FORM HANDLING ====================

function initializeContactForm() {
    const submitButton = $w('#btnSubmitContact');
    
    if (submitButton) {
        submitButton.onClick(async () => {
            // Disable button to prevent double submission
            submitButton.disable();
            submitButton.label = "Sending...";
            
            try {
                // Get form data
                const formData = {
                    name: $w('#inputName').value,
                    email: $w('#inputEmail').value,
                    phone: $w('#inputPhone').value,
                    message: $w('#inputMessage').value,
                    submittedAt: new Date(),
                    source: 'Website Contact Form',
                    status: 'New'
                };
                
                // Validate form
                if (!validateContactForm(formData)) {
                    submitButton.enable();
                    submitButton.label = "Send Message";
                    return;
                }
                
                // Submit to database
                const success = await submitContactForm(formData);
                
                if (success) {
                    // Show success message
                    showSuccessMessage();
                    
                    // Clear form
                    clearContactForm();
                    
                    // Track conversion
                    trackEvent('Contact Form', 'Submit', 'Success');
                    trackConversion('contact_form_submit');
                    
                    // Send email notification (backend function)
                    await sendEmailNotification(formData);
                    
                } else {
                    showErrorMessage("Something went wrong. Please try again or call us directly.");
                    trackEvent('Contact Form', 'Submit', 'Error');
                }
                
            } catch (error) {
                console.error('Form submission error:', error);
                showErrorMessage("Error submitting form. Please try again.");
                trackEvent('Contact Form', 'Error', error.message);
            } finally {
                submitButton.enable();
                submitButton.label = "Send Message";
            }
        });
    }
}

function validateContactForm(data) {
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        $w('#inputName').updateValidityIndication();
        showErrorMessage("Please enter your full name");
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        $w('#inputEmail').updateValidityIndication();
        showErrorMessage("Please enter a valid email address");
        return false;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    if (!data.phone || data.phone.length < 10 || !phoneRegex.test(data.phone)) {
        $w('#inputPhone').updateValidityIndication();
        showErrorMessage("Please enter a valid phone number");
        return false;
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        $w('#inputMessage').updateValidityIndication();
        showErrorMessage("Please enter a detailed message (at least 10 characters)");
        return false;
    }
    
    return true;
}

async function submitContactForm(formData) {
    // Import backend function
    import { insertContactSubmission } from 'backend/contactForm';
    
    try {
        const result = await insertContactSubmission(formData);
        return result.success;
    } catch (error) {
        console.error('Database insert error:', error);
        return false;
    }
}

async function sendEmailNotification(formData) {
    import { sendContactEmail } from 'backend/emailService';
    
    try {
        await sendContactEmail(formData);
    } catch (error) {
        console.error('Email notification error:', error);
    }
}

function clearContactForm() {
    $w('#inputName').value = '';
    $w('#inputEmail').value = '';
    $w('#inputPhone').value = '';
    $w('#inputMessage').value = '';
}

function showSuccessMessage() {
    if ($w('#successBox')) {
        $w('#successBox').show();
        $w('#successBox').expand();
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            $w('#successBox').collapse();
            setTimeout(() => $w('#successBox').hide(), 300);
        }, 5000);
    }
}

function showErrorMessage(message) {
    if ($w('#errorBox')) {
        $w('#errorText').text = message;
        $w('#errorBox').show();
        $w('#errorBox').expand();
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            $w('#errorBox').collapse();
            setTimeout(() => $w('#errorBox').hide(), 300);
        }, 5000);
    }
}

// ==================== APPOINTMENT BUTTONS ====================

function initializeAppointmentButtons() {
    // Get all appointment CTA buttons
    const appointmentButtons = [
        '#btnHeroAppointment',
        '#btnHeaderAppointment',
        '#btnServicesAppointment'
    ];
    
    appointmentButtons.forEach(buttonId => {
        if ($w(buttonId)) {
            $w(buttonId).onClick(() => {
                // Track button click
                trackEvent('Appointment', 'Click', buttonId);
                
                // Scroll to contact form
                scrollToSection('#contactSection');
                
                // Optional: Open Wix Bookings if installed
                // openBookingsModal();
            });
        }
    });
    
    // Handle phone call buttons
    const phoneButtons = ['#btnHeroPhone', '#btnHeaderPhone'];
    phoneButtons.forEach(buttonId => {
        if ($w(buttonId)) {
            $w(buttonId).onClick(() => {
                trackEvent('Phone', 'Click', buttonId);
                // Phone link is handled by href="tel:7033528888"
            });
        }
    });
}

function openBookingsModal() {
    // If Wix Bookings is installed
    import wixBookingsFrontend from 'wix-bookings-frontend';
    
    wixBookingsFrontend.openBookingsServicePage('YOUR_SERVICE_ID')
        .then(() => {
            console.log('Bookings opened');
            trackEvent('Bookings', 'Open', 'Success');
        })
        .catch(error => {
            console.error('Bookings error:', error);
            // Fallback to contact form
            scrollToSection('#contactSection');
        });
}

// ==================== ANIMATIONS ====================

function initializeAnimations() {
    // Fade-in animations for sections as they enter viewport
    const animatedSections = [
        '#aboutSection',
        '#doctorsSection', 
        '#servicesSection',
        '#contactSection'
    ];
    
    animatedSections.forEach(sectionId => {
        if ($w(sectionId)) {
            $w(sectionId).onViewportEnter(() => {
                animateSectionIn(sectionId);
            });
        }
    });
    
    // Service cards hover effects (handled by CSS, but can add JS if needed)
    animateServiceCards();
}

function animateSectionIn(sectionId) {
    const section = $w(sectionId);
    
    timeline()
        .add(section, {
            opacity: 1,
            y: 0,
            duration: 600,
            easing: 'easeOut'
        })
        .play();
}

function animateServiceCards() {
    // Get all service card repeaters
    if ($w('#serviceCardsRepeater')) {
        $w('#serviceCardsRepeater').onItemReady(($item, itemData, index) => {
            // Add entrance animation with stagger
            setTimeout(() => {
                timeline()
                    .add($item('#serviceCard'), {
                        opacity: 1,
                        y: 0,
                        duration: 400,
                        easing: 'easeOut'
                    })
                    .play();
            }, index * 100);
        });
    }
}

// ==================== MOBILE MENU ====================

function setupMobileMenu() {
    const menuButton = $w('#mobileMenuButton');
    const mobileMenu = $w('#mobileMenu');
    let isMenuOpen = false;
    
    menuButton.onClick(() => {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            mobileMenu.show();
            mobileMenu.expand();
            menuButton.icon = 'close';
        } else {
            mobileMenu.collapse();
            setTimeout(() => mobileMenu.hide(), 300);
            menuButton.icon = 'menu';
        }
        
        trackEvent('Mobile Menu', isMenuOpen ? 'Open' : 'Close', '');
    });
    
    // Close menu when navigation item clicked
    const mobileNavButtons = [
        '#btnMobileHome',
        '#btnMobileAbout',
        '#btnMobileDoctors',
        '#btnMobileServices',
        '#btnMobileContact'
    ];
    
    mobileNavButtons.forEach(buttonId => {
        if ($w(buttonId)) {
            $w(buttonId).onClick(() => {
                mobileMenu.collapse();
                setTimeout(() => mobileMenu.hide(), 300);
                menuButton.icon = 'menu';
                isMenuOpen = false;
            });
        }
    });
}

// ==================== SEO OPTIMIZATION ====================

function setupSEO() {
    // Set page title
    wixSeoFrontend.setTitle('Oakton Foot & Ankle Center | Expert Podiatrist in Fairfax, VA');
    
    // Set meta description
    wixSeoFrontend.setDescription(
        'Expert podiatric care in Fairfax, VA. Board-certified foot doctors treating heel pain, bunions, diabetic foot care, sports injuries & more. Same-day appointments. Call (703) 352-8888.'
    );
    
    // Set keywords
    wixSeoFrontend.setKeywords([
        'podiatrist Fairfax VA',
        'foot doctor Fairfax',
        'ankle specialist Virginia',
        'heel pain treatment',
        'bunion surgery',
        'diabetic foot care',
        'sports injury podiatrist'
    ]);
    
    // Set structured data (Schema.org)
    setStructuredData();
    
    // Set social media tags
    setSocialMediaTags();
}

function setStructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "@id": "https://www.oaktonfootankle.com",
        "name": "Oakton Foot & Ankle Center",
        "description": "Expert podiatric care serving Fairfax, VA",
        "url": "https://www.oaktonfootankle.com",
        "telephone": "+17033528888",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Your Street Address",
            "addressLocality": "Fairfax",
            "addressRegion": "VA",
            "postalCode": "22030",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "38.8462",
            "longitude": "-77.3064"
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "17:00"
            }
        ],
        "priceRange": "$$",
        "image": "https://www.oaktonfootankle.com/images/logo.png",
        "sameAs": [
            "https://www.facebook.com/oaktonfootankle",
            "https://www.instagram.com/oaktonfootankle"
        ]
    };
    
    // Add to page
    wixSeoFrontend.setStructuredData([structuredData]);
}

function setSocialMediaTags() {
    // Open Graph tags
    wixSeoFrontend.setTags([
        { type: 'og:title', value: 'Oakton Foot & Ankle Center | Expert Podiatrist in Fairfax, VA' },
        { type: 'og:description', value: 'Board-certified podiatrists providing comprehensive foot and ankle care in Fairfax, VA.' },
        { type: 'og:image', value: 'https://www.oaktonfootankle.com/images/hero.jpg' },
        { type: 'og:url', value: 'https://www.oaktonfootankle.com' },
        { type: 'og:type', value: 'website' },
        
        // Twitter Card
        { type: 'twitter:card', value: 'summary_large_image' },
        { type: 'twitter:title', value: 'Oakton Foot & Ankle Center' },
        { type: 'twitter:description', value: 'Expert podiatric care in Fairfax, VA' },
        { type: 'twitter:image', value: 'https://www.oaktonfootankle.com/images/hero.jpg' }
    ]);
}

// ==================== ANALYTICS & TRACKING ====================

function initializeAnalytics() {
    // Google Analytics is auto-integrated in Wix
    // But we can track custom events
    
    // Track scroll depth
    trackScrollDepth();
    
    // Track time on page
    trackTimeOnPage();
    
    // Track exit intent
    trackExitIntent();
}

function trackPageView() {
    // Track page view in Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: 'Home',
            page_location: wixLocation.url,
            page_path: wixLocation.path
        });
    }
}

function trackEvent(category, action, label) {
    // Track custom event
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            value: 1
        });
    }
    
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

function trackConversion(conversionName) {
    // Track conversion event
    if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
            send_to: 'AW-CONVERSION_ID/' + conversionName,
            value: 1.0,
            currency: 'USD'
        });
    }
}

function trackScrollDepth() {
    let maxScroll = 0;
    const milestones = [25, 50, 75, 100];
    const tracked = new Set();
    
    wixWindow.trackPageScroll((scrollY) => {
        const scrollPercentage = (scrollY / wixWindow.viewportHeight) * 100;
        
        if (scrollPercentage > maxScroll) {
            maxScroll = scrollPercentage;
            
            milestones.forEach(milestone => {
                if (scrollPercentage >= milestone && !tracked.has(milestone)) {
                    tracked.add(milestone);
                    trackEvent('Scroll Depth', `${milestone}%`, '');
                }
            });
        }
    });
}

function trackTimeOnPage() {
    const startTime = Date.now();
    
    // Track every 30 seconds
    const interval = setInterval(() => {
        const timeOnPage = Math.floor((Date.now() - startTime) / 1000);
        trackEvent('Engagement', 'Time on Page', `${timeOnPage}s`);
    }, 30000);
    
    // Clean up on page unload
    $w.onReady(() => {
        window.addEventListener('beforeunload', () => {
            clearInterval(interval);
        });
    });
}

function trackExitIntent() {
    let exitIntentShown = false;
    
    document.addEventListener('mouseleave', (e) => {
        if (e.clientY <= 0 && !exitIntentShown) {
            exitIntentShown = true;
            trackEvent('Exit Intent', 'Triggered', '');
            
            // Optional: Show exit intent popup
            // showExitIntentPopup();
        }
    });
}

// ==================== UTILITY FUNCTIONS ====================

function isMobile() {
    return wixWindow.formFactor === "Mobile";
}

function getDeviceType() {
    return wixWindow.formFactor; // "Desktop", "Tablet", or "Mobile"
}

// ==================== ERROR HANDLING ====================

// Global error handler
$w.onReady(() => {
    window.addEventListener('error', (error) => {
        console.error('Global error:', error);
        trackEvent('Error', 'JavaScript Error', error.message);
    });
});

// ==================== EXPORT FOR TESTING ====================

export {
    scrollToSection,
    validateContactForm,
    trackEvent,
    trackConversion
};
