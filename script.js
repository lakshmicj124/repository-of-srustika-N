// Smooth scroll navigation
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

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        hamburger.classList.toggle('active');
    });
}

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill bars for animation
document.querySelectorAll('.skill-progress').forEach((el, index) => {
    const width = el.style.width;
    el.style.setProperty('--width', width);
    el.style.width = '0';
});

// Animate skill bars when they come into view
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target.querySelector('.skill-progress');
            if (progressBar) {
                const width = progressBar.style.getPropertyValue('--width');
                progressBar.style.animation = 'fillBar 1.5s ease-out forwards';
                progressBar.style.width = width;
            }
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item').forEach(item => {
    skillObserver.observe(item);
});

// Observe project cards for animation
document.querySelectorAll('.project-card').forEach(card => {
    skillObserver.observe(card);
});

// Form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;

    // Simple validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }

    // Show success message (in real app, this would send to backend)
    showNotification('Message sent successfully! Thank you for reaching out.', 'success');
    form.reset();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Download resume
function downloadResume() {
    // Create a simple resume PDF or document
    const resumeContent = `
SRUSTIKA N
========================================
Email: ssrustika@gmail.com
Location: India

CAREER OBJECTIVE
================
Motivated and enthusiastic BCA graduate seeking an entry-level position as a Software Engineer, Testing Engineer, or Data Analyst. 
Eager to apply technical skills and knowledge in a dynamic organization where I can contribute, learn, and grow professionally.

PROFESSIONAL SKILLS
===================
Programming Languages: Java, Python, C++, JavaScript
Databases: SQL, MongoDB, Firebase
Web Technologies: HTML5, CSS3, JavaScript, React
Tools & Frameworks: Git, GitHub, REST APIs
Soft Skills: Problem Solving, Communication, Teamwork, Attention to Detail, Quick Learner, Adaptability

EDUCATION
=========
Bachelor of Computer Applications (BCA)
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeContent));
    element.setAttribute('download', 'Srustika_Resume.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    showNotification('Resume downloaded successfully!', 'success');
}

// Parallax effect on hero section
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        const scrolled = window.pageYOffset;
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Create floating particles in hero
function createParticles() {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(79, 70, 229, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 3 + 3}s infinite ease-in-out;
            pointer-events: none;
        `;
        starsContainer.appendChild(particle);
    }
}

// Add float animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(${Math.random() * 50 - 25}px);
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize particles
document.addEventListener('DOMContentLoaded', () => {
    createParticles();

    // Add subtle animations to stat cards on load
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
        }, index * 100);
    });

    // Initialize voice assistant
    new VoiceAssistant();
});

// Click outside to close mobile menu
document.addEventListener('click', (e) => {
    if (navMenu && navMenu.style.display === 'flex') {
        if (!e.target.closest('.nav-container')) {
            navMenu.style.display = 'none';
            if (hamburger) hamburger.classList.remove('active');
        }
    }
});

// Add keyboard accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.style.display === 'flex') {
        navMenu.style.display = 'none';
        if (hamburger) hamburger.classList.remove('active');
    }
});

// Performance optimization: Lazy loading images
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        imageObserver.observe(img);
    });
}

// Smooth page load animation
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.5s ease-out';
});

// Add fade in animation
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(fadeInStyle);

// Add scroll progress indicator
function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    // You can use this for a progress bar if needed
}

// Voice Assistant Functionality
class VoiceAssistant {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.button = document.getElementById('voice-assistant-btn');
        this.synth = window.speechSynthesis;
        this.init();
    }

    init() {
        if (!this.button) return;

        // Check if browser supports speech recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            this.button.style.display = 'none';
            console.warn('Speech recognition not supported in this browser');
            this.button.title = 'Voice Assistant (Not supported in this browser)';
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';

        this.recognition.onstart = () => {
            this.isListening = true;
            this.button.classList.add('listening');
            this.speak('Listening for your command...', true);
        };

        this.recognition.onend = () => {
            this.isListening = false;
            this.button.classList.remove('listening');
        };

        this.recognition.onresult = (event) => {
            const command = event.results[0][0].transcript.toLowerCase().trim();
            console.log('Voice command recognized:', command);
            this.processCommand(command);
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            let errorMessage = 'Voice recognition error.';
            if (event.error === 'not-allowed') {
                errorMessage = 'Microphone access denied. Please allow microphone access and try again.';
            } else if (event.error === 'no-speech') {
                errorMessage = 'No speech detected. Please try again.';
            } else {
                errorMessage = 'Voice recognition error. Please try again.';
            }
            showNotification(errorMessage, 'error');
            this.speak(errorMessage, true);
        };

        this.button.addEventListener('click', () => {
            if (this.isListening) {
                this.recognition.stop();
            } else {
                this.recognition.start();
            }
        });
    }

    // Method to speak with female voice
    speak(text, isStatus = false) {
        if (!this.synth) return;

        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set female voice
        this.setFemaleVoice(utterance);
        
        // Set voice properties for more feminine sound
        utterance.rate = isStatus ? 1.0 : 0.9; // Normal speed for status, slightly slower for responses
        utterance.pitch = isStatus ? 1.2 : 1.1; // Higher pitch for status messages
        utterance.volume = 0.8;
        
        this.synth.speak(utterance);
    }

    // Method to find and set female voice
    setFemaleVoice(utterance) {
        if (!this.synth) return;

        const voices = this.synth.getVoices();
        
        // Priority list of female voices to try
        const femaleVoiceNames = [
            'Microsoft Zira', 'Zira', 'Susan', 'Samantha', 'Victoria', 
            'Google UK English Female', 'Google US English Female',
            'Karen', 'Tessa', 'Moira', 'Alex (Enhanced)', 'Siri'
        ];
        
        // First try exact matches with known female voice names
        let femaleVoice = voices.find(voice => 
            femaleVoiceNames.some(name => voice.name.includes(name))
        );
        
        // If no exact match, try broader search
        if (!femaleVoice) {
            femaleVoice = voices.find(voice => 
                voice.name.toLowerCase().includes('female') || 
                voice.name.toLowerCase().includes('woman') || 
                voice.name.toLowerCase().includes('zira') || 
                voice.name.toLowerCase().includes('susan') ||
                voice.name.toLowerCase().includes('samantha') ||
                voice.name.toLowerCase().includes('victoria') ||
                voice.name.toLowerCase().includes('karen') ||
                voice.name.toLowerCase().includes('tessa') ||
                voice.name.toLowerCase().includes('moira') ||
                (voice.lang.includes('en') && (
                    voice.name.toLowerCase().includes('english') ||
                    voice.name.toLowerCase().includes('us') ||
                    voice.name.toLowerCase().includes('uk') ||
                    voice.name.toLowerCase().includes('google')
                ))
            );
        }
        
        if (femaleVoice) {
            utterance.voice = femaleVoice;
            console.log('Using female voice:', femaleVoice.name);
        } else {
            console.log('Female voice not found, using default voice');
        }
    }

    processCommand(command) {
        console.log('Voice command:', command);
        
        // Define navigation commands with variations
        const commands = {
            'home': '#home',
            'about': '#about', 
            'skills': '#skills',
            'projects': '#projects',
            'contact': '#contact',
            'go to home': '#home',
            'go to about': '#about',
            'go to skills': '#skills',
            'go to projects': '#projects',
            'go to contact': '#contact',
            'navigate to home': '#home',
            'navigate to about': '#about',
            'navigate to skills': '#skills',
            'navigate to projects': '#projects',
            'navigate to contact': '#contact',
            'take me to home': '#home',
            'take me to about': '#about',
            'take me to skills': '#skills',
            'take me to projects': '#projects',
            'take me to contact': '#contact',
            'show me home': '#home',
            'show me about': '#about',
            'show me skills': '#skills',
            'show me projects': '#projects',
            'show me contact': '#contact'
        };

        const target = commands[command];
        
        if (target) {
            const element = document.querySelector(target);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                const sectionName = target.substring(1).charAt(0).toUpperCase() + target.substring(1).slice(1);
                showNotification(`🎯 Navigating to ${sectionName} section`, 'success');
                this.speak(`Navigating to ${sectionName} section`, true);
                return;
            }
        }
        
        // Try to find partial matches for more flexible recognition
        const sectionNames = ['home', 'about', 'skills', 'projects', 'contact'];
        for (const section of sectionNames) {
            if (command.includes(section) || 
                (section === 'skills' && command.includes('skill')) ||
                (section === 'projects' && (command.includes('project') || command.includes('work')))) {
                const element = document.querySelector(`#${section}`);
                if (element) {
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    const sectionName = section.charAt(0).toUpperCase() + section.slice(1);
                    showNotification(`🎯 Navigating to ${sectionName} section`, 'success');
                    this.speak(`Navigating to ${sectionName} section`, true);
                    return;
                }
            }
        }
        
        // If no match found, provide helpful suggestions
        showNotification(`❓ Command not recognized. Try saying "go to home", "about", "skills", "projects", or "contact"`, 'error');
        this.speak(`Command not recognized. Try saying go to home, about, skills, projects, or contact`, true);
    }
}

window.addEventListener('scroll', updateScrollProgress);

// Voice Welcome Function
function playWelcomeMessage() {
    if ('speechSynthesis' in window) {
        const synth = window.speechSynthesis;
        
        // Create welcome message
        const welcomeText = "Welcome to Srustika N's portfolio website. I'm your voice assistant. You can use voice commands to navigate through the site. Try saying 'go to about' or 'go to skills'.";
        
        const utterance = new SpeechSynthesisUtterance(welcomeText);
        
        // Function to find and set female voice
        const setFemaleVoice = () => {
            const voices = synth.getVoices();
            
            // Priority list of female voices to try
            const femaleVoiceNames = [
                'Microsoft Zira', 'Zira', 'Susan', 'Samantha', 'Victoria', 
                'Google UK English Female', 'Google US English Female',
                'Karen', 'Tessa', 'Moira', 'Alex (Enhanced)', 'Siri'
            ];
            
            // First try exact matches with known female voice names
            let femaleVoice = voices.find(voice => 
                femaleVoiceNames.some(name => voice.name.includes(name))
            );
            
            // If no exact match, try broader search
            if (!femaleVoice) {
                femaleVoice = voices.find(voice => 
                    voice.name.toLowerCase().includes('female') || 
                    voice.name.toLowerCase().includes('woman') || 
                    voice.name.toLowerCase().includes('zira') || 
                    voice.name.toLowerCase().includes('susan') ||
                    voice.name.toLowerCase().includes('samantha') ||
                    voice.name.toLowerCase().includes('victoria') ||
                    voice.name.toLowerCase().includes('karen') ||
                    voice.name.toLowerCase().includes('tessa') ||
                    voice.name.toLowerCase().includes('moira') ||
                    (voice.lang.includes('en') && (
                        voice.name.toLowerCase().includes('english') ||
                        voice.name.toLowerCase().includes('us') ||
                        voice.name.toLowerCase().includes('uk') ||
                        voice.name.toLowerCase().includes('google')
                    ))
                );
            }
            
            if (femaleVoice) {
                utterance.voice = femaleVoice;
                console.log('Welcome message using female voice:', femaleVoice.name);
            } else {
                console.log('Female voice not found for welcome, using default');
            }
        };
        
        // Set voice properties for more feminine sound
        utterance.rate = 0.9; // Slightly slower
        utterance.pitch = 1.1; // Slightly higher pitch
        utterance.volume = 0.8;
        
        // Try to set female voice immediately
        setFemaleVoice();
        
        // Also listen for voices changed event (some browsers load voices asynchronously)
        if (synth.onvoiceschanged !== undefined) {
            synth.onvoiceschanged = setFemaleVoice;
        }
        
        synth.speak(utterance);
        console.log('Welcome message played');
    } else {
        console.log('Speech synthesis not supported');
    }
}

// Play welcome message on page load (with user interaction check)
let welcomePlayed = false;

function tryPlayWelcome() {
    if (!welcomePlayed) {
        // Check if speech synthesis is available and user has interacted
        if ('speechSynthesis' in window && document.visibilityState === 'visible') {
            playWelcomeMessage();
            welcomePlayed = true;
        }
    }
}

// Try to play welcome message after a short delay
setTimeout(tryPlayWelcome, 2000);

// Also try on first user interaction
document.addEventListener('click', () => {
    if (!welcomePlayed) {
        setTimeout(tryPlayWelcome, 500);
    }
}, { once: true });

document.addEventListener('keydown', () => {
    if (!welcomePlayed) {
        setTimeout(tryPlayWelcome, 500);
    }
}, { once: true });

console.log('Portfolio loaded successfully!');
