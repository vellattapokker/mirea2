// Smooth scrolling for navigation links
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

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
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

// Observe product cards and sections
document.querySelectorAll('.product-card, .about-text, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            // In a real application, you would send this data to a server
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        }
    });
}

// Add to cart button handlers
document.querySelectorAll('.btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        
        // Add animation effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // In a real application, you would add the item to a cart
        alert(`${productName} added to cart!`);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const bottle = document.querySelector('.perfume-bottle-img');
    
    if (hero && bottle && scrolled < window.innerHeight) {
        const parallaxSpeed = scrolled * 0.5;
        bottle.style.transform = `translateY(${parallaxSpeed}px)`;
    }
});

// Add hover effect to product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const bottle = this.querySelector('.product-bottle-img');
        if (bottle) {
            bottle.style.transform = 'scale(1.1) rotate(5deg)';
            bottle.style.transition = 'transform 0.3s ease';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const bottle = this.querySelector('.product-bottle-img');
        if (bottle) {
            bottle.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// Background Music Control
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

// Detect mobile device
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
           (window.innerWidth <= 768 && window.innerHeight <= 1024);
}

// Function to unmute and set volume
function unmuteMusic() {
    if (backgroundMusic && !backgroundMusic.paused) {
        backgroundMusic.muted = false;
        backgroundMusic.volume = 0.5;
        musicPlaying = true;
        if (musicToggle) {
            musicToggle.classList.remove('paused');
        }
    }
}

// Function to start autoplay - start muted first (browsers allow this), then unmute immediately
function startAutoplay() {
    if (backgroundMusic && backgroundMusic.paused) {
        // Start with muted audio (browsers allow autoplay when muted)
        backgroundMusic.muted = true;
        backgroundMusic.volume = 0;
        
        const playPromise = backgroundMusic.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Music started muted, unmute immediately (very short delay)
                setTimeout(() => {
                    unmuteMusic();
                }, 50); // Very short delay to ensure play has started
            }).catch(error => {
                // If muted play fails, try with sound directly
                backgroundMusic.muted = false;
                backgroundMusic.volume = 0.5;
                backgroundMusic.play().then(() => {
                    musicPlaying = true;
                    if (musicToggle) {
                        musicToggle.classList.remove('paused');
                    }
                }).catch(err => {
                    // Retry after a delay
                    setTimeout(() => {
                        startAutoplay();
                    }, 500);
                });
            });
        }
    } else if (backgroundMusic && !backgroundMusic.paused && backgroundMusic.muted) {
        // Already playing but muted, unmute it immediately
        unmuteMusic();
    }
}

// Initialize music settings and attempt autoplay
if (backgroundMusic) {
    // Start with muted (HTML already has muted attribute)
    backgroundMusic.muted = true;
    backgroundMusic.volume = 0;
    
    // Set playsinline for iOS (required for autoplay on iOS)
    backgroundMusic.setAttribute('playsinline', 'true');
    backgroundMusic.setAttribute('webkit-playsinline', 'true');
    
    // Mobile-specific: Enable autoplay on iOS
    if (isMobileDevice()) {
        backgroundMusic.load();
    }
    
    // Immediately try to start and unmute
    setTimeout(() => {
        if (!backgroundMusic.paused) {
            // Already playing, unmute immediately
            unmuteMusic();
        } else {
            // Try to start
            startAutoplay();
        }
    }, 100);
    
    // Try when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            if (backgroundMusic.paused) {
                startAutoplay();
            } else {
                unmuteMusic();
            }
        });
    } else {
        if (backgroundMusic.paused) {
            startAutoplay();
        } else {
            unmuteMusic();
        }
    }
    
    // Try when page is fully loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (backgroundMusic.paused) {
                startAutoplay();
            } else {
                unmuteMusic();
            }
        }, 100);
    });
    
    // Try when audio metadata is loaded
    backgroundMusic.addEventListener('loadedmetadata', () => {
        if (backgroundMusic.paused) {
            startAutoplay();
        } else {
            unmuteMusic();
        }
    });
    
    // Try when audio can start playing
    backgroundMusic.addEventListener('canplay', () => {
        if (backgroundMusic.paused) {
            startAutoplay();
        } else {
            unmuteMusic();
        }
    });
    
    // Try when audio is fully ready
    backgroundMusic.addEventListener('canplaythrough', () => {
        if (backgroundMusic.paused) {
            startAutoplay();
        } else {
            unmuteMusic();
        }
    });
    
    // Aggressively try to unmute if already playing muted
    const unmuteAttempts = [100, 200, 300, 500, 800, 1200, 2000, 3000];
    unmuteAttempts.forEach(delay => {
        setTimeout(() => {
            if (!backgroundMusic.paused && backgroundMusic.muted) {
                unmuteMusic();
            } else if (backgroundMusic.paused) {
                startAutoplay();
            }
        }, delay);
    });
    
    // Continuous monitoring - check every 500ms and unmute if needed
    setInterval(() => {
        if (!backgroundMusic.paused && backgroundMusic.muted && !musicPlaying) {
            unmuteMusic();
        } else if (backgroundMusic.paused && !musicPlaying) {
            startAutoplay();
        }
    }, 500);
}

// Toggle music play/pause button
if (musicToggle && backgroundMusic) {
    musicToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        
        if (backgroundMusic.paused) {
            backgroundMusic.muted = false;
            backgroundMusic.volume = 0.5;
            backgroundMusic.play().then(() => {
                musicPlaying = true;
                musicToggle.classList.remove('paused');
            }).catch(error => {
                console.log('Could not play music:', error);
            });
        } else {
            backgroundMusic.pause();
            musicPlaying = false;
            musicToggle.classList.add('paused');
        }
    });
    
    // Also handle touch events for mobile
    musicToggle.addEventListener('touchend', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (backgroundMusic.paused) {
            backgroundMusic.muted = false;
            backgroundMusic.volume = 0.5;
            backgroundMusic.play().then(() => {
                musicPlaying = true;
                musicToggle.classList.remove('paused');
            }).catch(error => {
                console.log('Could not play music:', error);
            });
        } else {
            backgroundMusic.pause();
            musicPlaying = false;
            musicToggle.classList.add('paused');
        }
    });
    
    // Update button state based on audio state
    backgroundMusic.addEventListener('play', () => {
        musicPlaying = true;
        musicToggle.classList.remove('paused');
    });
    
    backgroundMusic.addEventListener('pause', () => {
        musicPlaying = false;
        musicToggle.classList.add('paused');
    });
}

