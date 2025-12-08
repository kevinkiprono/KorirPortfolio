// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Smooth scroll for navigation links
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

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-cyan-400');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('text-cyan-400');
        }
    });
});

// Form submission with validation and email sending
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    console.log('Attempting to initialize contact form...');
    
    if (!contactForm) {
        console.warn('Contact form not found');
        return;
    }

    console.log('Contact form found, attaching listeners...');

    // Initialize EmailJS with your actual public key
    if (typeof emailjs === 'undefined') {
        console.error('EmailJS library not loaded');
        return;
    }
    
    emailjs.init('IW1VorNMyn49NOqRs');
    console.log('EmailJS initialized successfully');

    // Remove any existing listeners to avoid duplicates
    const newForm = contactForm.cloneNode(true);
    contactForm.parentNode.replaceChild(newForm, contactForm);
    
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', function(e) {
        console.log('Submit event fired');
        e.preventDefault();
        e.stopPropagation();
        console.log('Form submission prevented, processing with EmailJS...');

        // Get form values
        const userName = form.querySelector('input[name="user_name"]')?.value.trim();
        const userEmail = form.querySelector('input[name="user_email"]')?.value.trim();
        const message = form.querySelector('textarea[name="message"]')?.value.trim();
        
        console.log('Form values:', { userName, userEmail, message });

        // Basic validation
        const inputs = form.querySelectorAll('input, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('border-red-500');
                input.classList.remove('border-slate-700');
            } else {
                input.classList.remove('border-red-500');
                input.classList.add('border-slate-700');
            }
        });

        if (isValid && userName && userEmail && message) {
            console.log('Form is valid, sending email...');
            
            // Send email using EmailJS
            const templateParams = {
                to_email: 'kevinkiprono431@gmail.com',
                user_name: userName,
                user_email: userEmail,
                message: message
            };

            console.log('Template params:', templateParams);

            emailjs.send('service_3h4am08', 'template_ke2s2hq', templateParams)
                .then(function(response) {
                    console.log('✅ Email sent successfully:', response);
                    showNotification('Message sent successfully! I will get back to you soon.', 'success');
                    form.reset();
                })
                .catch(function(error) {
                    console.error('❌ EmailJS error details:', error);
                    console.error('Error status:', error.status);
                    console.error('Error text:', error.text);
                    showNotification('Error sending message. Please try again or email me directly.', 'error');
                });
        } else {
            console.log('Form validation failed');
            showNotification('Please fill out all fields correctly.', 'error');
        }
        
        return false;
    }, false);
    
    console.log('Contact form listener attached successfully');
}

// Initialize contact form when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('✅ DOMContentLoaded event fired');
        initializeContactForm();
    });
} else {
    console.log('✅ Document already loaded, initializing immediately');
    initializeContactForm();
}

// Also try on load event as backup
window.addEventListener('load', () => {
    console.log('✅ Window load event fired');
    const form = document.getElementById('contact-form');
    if (form && !form.hasListener) {
        initializeContactForm();
    }
}, false);

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 px-6 py-4 rounded-lg text-white font-semibold ${
        type === 'success' 
            ? 'bg-gradient-to-r from-cyan-400 to-blue-500' 
            : 'bg-gradient-to-r from-red-500 to-pink-500'
    } shadow-lg animate-pulse`;
    
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Add CSS animation for fadeOut
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Animate skill bars on scroll into view
const skillBars = document.querySelectorAll('[style*="width:"]');
const skillBarObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.transition = 'width 1s ease';
                bar.style.width = width;
            }, 100);
            
            skillBarObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

// Observe skill progress bars
document.querySelectorAll('.bg-gradient-to-r.from-cyan-400.to-blue-500[style*="width:"]').forEach(bar => {
    skillBarObserver.observe(bar);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const heroSection = document.getElementById('home');
    const scrollPosition = window.pageYOffset;
    
    if (heroSection && scrollPosition < window.innerHeight) {
        // Subtle parallax movement
        const parallaxValue = scrollPosition * 0.5;
        heroSection.style.transform = `translateY(${parallaxValue}px)`;
    }
});

// Add hover effect to project cards
const projectCards = document.querySelectorAll('[class*="scale-105"]');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
    });
});

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize for responsive design
const handleResize = debounce(() => {
    // Add any responsive logic here
    console.log('Window resized');
}, 250);

window.addEventListener('resize', handleResize);

// Load animations on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Page visibility handling (pause animations when tab is not active)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.querySelectorAll('[style*="animation"]').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    } else {
        document.querySelectorAll('[style*="animation"]').forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }
});

// Email validation function
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Add email validation to form
const emailInput = document.querySelector('input[type="email"]');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            this.classList.add('border-red-500');
            this.classList.remove('border-slate-700');
        } else {
            this.classList.remove('border-red-500');
            this.classList.add('border-slate-700');
        }
    });
}

// Add scroll-to-top button functionality
function addScrollToTopButton() {
    if (!document.getElementById('scroll-to-top')) {
        const button = document.createElement('button');
        button.id = 'scroll-to-top';
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-full shadow-lg opacity-0 invisible transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center z-40';
        document.body.appendChild(button);

        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                button.classList.remove('opacity-0', 'invisible');
                button.classList.add('opacity-100', 'visible');
            } else {
                button.classList.add('opacity-0', 'invisible');
                button.classList.remove('opacity-100', 'visible');
            }
        });

        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

addScrollToTopButton();

// Resume Upload and Download Functionality
const resumeInput = document.getElementById('resume-input');
const browseBtn = document.getElementById('browse-btn');
const uploadArea = document.getElementById('upload-area');
const fileInfo = document.getElementById('file-info');
const fileName = document.getElementById('file-name');
const clearBtn = document.getElementById('clear-btn');
const downloadBtn = document.getElementById('download-btn');
const downloadArea = document.getElementById('download-area');

let uploadedResume = null;

// Load resume from localStorage on page load
window.addEventListener('load', () => {
    const savedResume = localStorage.getItem('userResume');
    if (savedResume) {
        uploadedResume = JSON.parse(savedResume);
        updateResumeUI();
    }
});

// Browse button click
browseBtn.addEventListener('click', () => {
    resumeInput.click();
});

// File input change
resumeInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleFileUpload(file);
    }
});

// Drag and drop functionality
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('border-cyan-400', 'bg-slate-700');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('border-cyan-400', 'bg-slate-700');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('border-cyan-400', 'bg-slate-700');
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
        handleFileUpload(file);
    } else {
        showNotification('Please upload a PDF file', 'error');
    }
});

function handleFileUpload(file) {
    // Check file type
    if (file.type !== 'application/pdf') {
        showNotification('Only PDF files are supported', 'error');
        return;
    }

    // Check file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
        showNotification('File size must be less than 10MB', 'error');
        return;
    }

    // Convert file to base64
    const reader = new FileReader();
    reader.onload = (e) => {
        uploadedResume = {
            name: file.name,
            data: e.target.result,
            size: (file.size / 1024 / 1024).toFixed(2)
        };

        // Save to localStorage
        localStorage.setItem('userResume', JSON.stringify(uploadedResume));
        
        updateResumeUI();
        showNotification(`Resume "${file.name}" uploaded successfully!`, 'success');
    };
    reader.readAsDataURL(file);
}

function updateResumeUI() {
    if (uploadedResume) {
        // Update upload section
        fileInfo.classList.remove('hidden');
        fileName.textContent = uploadedResume.name;
        browseBtn.textContent = 'Change Resume';

        // Update download section
        downloadArea.innerHTML = `
            <div class="bg-slate-800 p-6 rounded-lg mb-4 border border-slate-600">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-gray-200 font-semibold">${uploadedResume.name}</p>
                        <p class="text-gray-400 text-sm mt-1">${uploadedResume.size} MB</p>
                    </div>
                    <i class="fas fa-file-pdf text-red-500 text-4xl"></i>
                </div>
            </div>
            <button id="download-btn-new" class="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition">
                <i class="fas fa-download mr-2"></i>Download Resume
            </button>
        `;
        downloadBtn.disabled = false;
        downloadBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        
        // Add click event to new download button
        const newDownloadBtn = document.getElementById('download-btn-new');
        if (newDownloadBtn) {
            newDownloadBtn.addEventListener('click', downloadResume);
        }
    } else {
        // Reset UI
        fileInfo.classList.add('hidden');
        browseBtn.textContent = 'Choose File';
        downloadBtn.disabled = true;
        downloadBtn.classList.add('opacity-50', 'cursor-not-allowed');
        downloadArea.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-inbox text-5xl text-gray-500 mb-4"></i>
                <p class="text-gray-400">No resume uploaded yet</p>
            </div>
            <button id="download-btn-new" class="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition disabled opacity-50 cursor-not-allowed" disabled>
                <i class="fas fa-download mr-2"></i>Download Resume
            </button>
        `;
    }
}

// Clear file
clearBtn.addEventListener('click', () => {
    uploadedResume = null;
    resumeInput.value = '';
    localStorage.removeItem('userResume');
    updateResumeUI();
    showNotification('Resume cleared', 'success');
});

// Download resume
function downloadResume() {
    if (uploadedResume) {
        const link = document.createElement('a');
        link.href = uploadedResume.data;
        link.download = uploadedResume.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification(`Downloading ${uploadedResume.name}...`, 'success');
    }
}

downloadBtn.addEventListener('click', downloadResume);

// Console message
console.log('%c Welcome to my Portfolio! ', 'background: linear-gradient(to right, #06b6d4, #3b82f6); color: white; font-size: 16px; padding: 10px 20px; border-radius: 5px;');

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully!');
});