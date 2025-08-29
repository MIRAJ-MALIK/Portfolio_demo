// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const rainbowToggle = document.getElementById('rainbow-toggle');
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const backToTop = document.getElementById('back-to-top');
const typingText = document.getElementById('typing-text');
const contactForm = document.getElementById('contact-form');
const projectModal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const viewProjectBtns = document.querySelectorAll('.view-project');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const chatboxClose = document.getElementById('chatbox-close');
const chatboxInput = document.getElementById('chatbox-input');
const chatboxSend = document.getElementById('chatbox-send');
const chatboxLog = document.getElementById('chatbox-log');

// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Theme Toggle
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

if (localStorage.getItem('theme') === 'rainbow') {
    document.body.classList.add('rainbow-mode');
    rainbowToggle.textContent = '🎨';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.remove('rainbow-mode');
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = '☀️';
        rainbowToggle.textContent = '🌈';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌙';
    }
});

rainbowToggle.addEventListener('click', () => {
    document.body.classList.remove('dark-mode');
    document.body.classList.toggle('rainbow-mode');
    if (document.body.classList.contains('rainbow-mode')) {
        localStorage.setItem('theme', 'rainbow');
        rainbowToggle.textContent = '🎨';
        themeToggle.textContent = '🌙';
    } else {
        localStorage.setItem('theme', 'light');
        rainbowToggle.textContent = '🌈';
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Typing Effect
const texts = [
    'Technical Expert at Hostseba',
    'Web Developer',
    'WordPress Specialist',
    'JavaScript Developer'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;
let deletingDelay = 50;
let pauseDelay = 1500;

function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = deletingDelay;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 100;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingDelay = pauseDelay;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingDelay = 500;
    }
    
    setTimeout(type, typingDelay);
}

// Start typing effect
setTimeout(type, 1000);

// Project Filter
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Project Modal
viewProjectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const projectId = btn.getAttribute('data-project');
        const projectCard = btn.closest('.project-card');
        const projectImg = projectCard.querySelector('.project-img').src;
        const projectTitle = projectCard.querySelector('.project-title').textContent;
        const projectDesc = projectCard.querySelector('.project-desc').textContent;
        const projectTags = projectCard.querySelectorAll('.project-tag');
        
        document.getElementById('modal-img').src = projectImg;
        document.getElementById('modal-title').textContent = projectTitle;
        document.getElementById('modal-subtitle').textContent = projectDesc;
        
        const modalTags = document.getElementById('modal-tags');
        modalTags.innerHTML = '';
        
        projectTags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'modal-tag';
            span.textContent = tag.textContent;
            modalTags.appendChild(span);
        });
        
        projectModal.classList.add('show');
    });
});

modalClose.addEventListener('click', () => {
    projectModal.classList.remove('show');
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('show');
    }
});

// Contact Form Validation
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Name validation
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('name-error');
    
    if (nameInput.value.trim() === '') {
        nameError.style.display = 'block';
        nameInput.classList.add('error');
        isValid = false;
    } else {
        nameError.style.display = 'none';
        nameInput.classList.remove('error');
    }
    
    // Email validation
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(emailInput.value)) {
        emailError.style.display = 'block';
        emailInput.classList.add('error');
        isValid = false;
    } else {
        emailError.style.display = 'none';
        emailInput.classList.remove('error');
    }
    
    // Message validation
    const messageInput = document.getElementById('message');
    const messageError = document.getElementById('message-error');
    
    if (messageInput.value.trim() === '') {
        messageError.style.display = 'block';
        messageInput.classList.add('error');
        isValid = false;
    } else {
        messageError.style.display = 'none';
        messageInput.classList.remove('error');
    }
    
    if (isValid) {
        // Form is valid, you can submit it here
        alert('Form submitted successfully!');
        contactForm.reset();
    }
});

// Chatbox Functionality
function addMessage(message, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${isUser ? 'user' : 'bot'}`;
    messageDiv.textContent = message;
    
    chatboxLog.appendChild(messageDiv);
    chatboxLog.scrollTop = chatboxLog.scrollHeight;
}

function sendChatToLLM(prompt) {
    // This is a demo function that would normally send the prompt to an LLM API
    // For now, it returns a demo response based on the input
    
    const lowerPrompt = prompt.toLowerCase();
    
    if (lowerPrompt.includes('hello') || lowerPrompt.includes('hi')) {
        return "Hello! How can I help you today?";
    } else if (lowerPrompt.includes('service') || lowerPrompt.includes('offer')) {
        return "I offer web development, WordPress development, and responsive design services.";
    } else if (lowerPrompt.includes('project') || lowerPrompt.includes('work')) {
        return "I've worked on various projects including e-commerce sites, WordPress websites, and JavaScript applications.";
    } else if (lowerPrompt.includes('contact') || lowerPrompt.includes('email')) {
        return "You can reach me at contact@ebnemiraj.com or through the contact form on this website.";
    } else if (lowerPrompt.includes('experience') || lowerPrompt.includes('skill')) {
        return "My skills include HTML, CSS, JavaScript, WordPress, and responsive web design.";
    } else if (lowerPrompt.includes('price') || lowerPrompt.includes('cost')) {
        return "Pricing depends on project requirements. Please contact me for a detailed quote.";
    } else if (lowerPrompt.includes('time') || lowerPrompt.includes('long')) {
        return "Project timelines vary based on complexity. Simple websites take 1-2 weeks, while complex applications may take several months.";
    } else {
        return "I'm not sure how to answer that. Please feel free to ask about my services, projects, or experience.";
    }
}

chatboxSend.addEventListener('click', () => {
    const message = chatboxInput.value.trim();
    
    if (message) {
        addMessage(message, true);
        chatboxInput.value = '';
        
        // Simulate AI response after a short delay
        setTimeout(() => {
            const response = sendChatToLLM(message);
            addMessage(response);
        }, 500);
    }
});

chatboxInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        chatboxSend.click();
    }
});

// 3D Particle Background
function initParticleBackground() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = getComputedStyle(document.documentElement).getPropertyValue('--primary');
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) {
                this.speedX = -this.speedX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.speedY = -this.speedY;
            }
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function createParticles() {
        for (let i = 0; i < 100; i++) {
            particles.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--primary').substring(1, 3), 16)}, ${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--primary').substring(3, 5), 16)}, ${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--primary').substring(5, 7), 16)}, 0.1)`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animateParticles);
    }

    createParticles();
    animateParticles();
}

// Initialize particle background
initParticleBackground();

// GSAP Animations
gsap.from('.hero-content', {
    duration: 1,
    y: 50,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.hero-image', {
    duration: 1,
    x: 50,
    opacity: 0,
    delay: 0.5,
    ease: 'power3.out'
});

gsap.utils.toArray('section').forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

gsap.utils.toArray('.card-3d').forEach(card => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
    });
});

// Nav link active state on scroll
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
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});