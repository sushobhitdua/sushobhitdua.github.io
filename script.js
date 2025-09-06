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

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.className = 'fas fa-bars text-xl';
    } else {
        icon.className = 'fas fa-times text-xl';
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.mobile-menu-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.className = 'fas fa-bars text-xl';
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('bg-white/95');
        nav.classList.remove('bg-white/90');
    } else {
        nav.classList.add('bg-white/90');
        nav.classList.remove('bg-white/95');
    }
});

// Add scroll reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Add CSS animation classes
const style = document.createElement('style');
style.textContent = `
    .animate-fade-in {
        animation: fadeIn 0.6s ease-out forwards;
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Initially hide sections */
    section {
        opacity: 0;
        transform: translateY(30px);
    }
    
    /* Don't hide the hero section */
    #home {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Typing animation for hero section
const heroTitle = document.querySelector('#home h1');
if (heroTitle) {
    const text = heroTitle.innerHTML;
    heroTitle.innerHTML = '';
    
    setTimeout(() => {
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        typeWriter();
    }, 500);
}

// Add hover effects to project cards
document.querySelectorAll('.group').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Add particles effect to hero section (optional)
function createParticles() {
    const heroSection = document.querySelector('#home');
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(37, 99, 235, 0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: float ${5 + Math.random() * 10}s infinite linear;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 5}s;
        `;
        heroSection.appendChild(particle);
    }
}

// Add particle animation CSS
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        25% {
            opacity: 1;
        }
        75% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Initialize particles
createParticles();

// Tab functionality for My Journey section
document.addEventListener('DOMContentLoaded', function() {
    const experienceTab = document.getElementById('experience-tab');
    const educationTab = document.getElementById('education-tab');
    const experienceContent = document.getElementById('experience-content');
    const educationContent = document.getElementById('education-content');

    function switchTab(activeTab, inactiveTab, activeContent, inactiveContent) {
        // Update tab buttons
        activeTab.classList.add('active', 'bg-primary', 'text-white');
        activeTab.classList.remove('text-gray-600', 'hover:text-primary');
        
        inactiveTab.classList.remove('active', 'bg-primary', 'text-white');
        inactiveTab.classList.add('text-gray-600', 'hover:text-primary');
        
        // Update content visibility
        activeContent.classList.remove('hidden');
        inactiveContent.classList.add('hidden');
    }

    experienceTab.addEventListener('click', () => {
        switchTab(experienceTab, educationTab, experienceContent, educationContent);
    });

    educationTab.addEventListener('click', () => {
        switchTab(educationTab, experienceTab, educationContent, experienceContent);
    });

    // Initialize first tab as active
    experienceTab.classList.add('active', 'bg-primary', 'text-white');
    educationTab.classList.add('text-gray-600', 'hover:text-primary');
});