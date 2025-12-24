/* =====================================================
   OFFKET IT SOLUTIONS - JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initParticles();
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initCounterAnimation();
    initChatbot();
    initAIDemo();
    initContactForm();
    initBackToTop();
});

/* =====================================================
   PARTICLES BACKGROUND
   ===================================================== */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: rgba(26, 107, 107, ${Math.random() * 0.5 + 0.1});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatParticle ${Math.random() * 20 + 10}s linear infinite;
        pointer-events: none;
    `;
    container.appendChild(particle);
}

// Add particle animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* =====================================================
   NAVBAR
   ===================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* =====================================================
   MOBILE MENU
   ===================================================== */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });
}

/* =====================================================
   SMOOTH SCROLL
   ===================================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* =====================================================
   SCROLL ANIMATIONS
   ===================================================== */
function initScrollAnimations() {
    const elements = document.querySelectorAll('.service-card, .ai-feature-card, .about-card, .feature-item, .contact-item');
    
    elements.forEach(el => {
        el.classList.add('fade-in');
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => observer.observe(el));
}

/* =====================================================
   COUNTER ANIMATION
   ===================================================== */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

/* =====================================================
   AI CHATBOT
   ===================================================== */
function initChatbot() {
    const toggle = document.getElementById('chatbotToggle');
    const container = document.getElementById('chatbotContainer');
    const close = document.getElementById('chatbotClose');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');
    const messages = document.getElementById('chatbotMessages');
    const notification = document.querySelector('.chatbot-notification');
    const quickReplies = document.querySelectorAll('.quick-reply');
    
    // Toggle chatbot
    toggle.addEventListener('click', () => {
        container.classList.toggle('active');
        if (container.classList.contains('active')) {
            notification.style.display = 'none';
            input.focus();
        }
    });
    
    close.addEventListener('click', () => {
        container.classList.remove('active');
    });
    
    // Send message
    const sendMessage = () => {
        const text = input.value.trim();
        if (text) {
            addMessage(text, 'user');
            input.value = '';
            
            // Show typing indicator
            showTyping();
            
            // Simulate AI response
            setTimeout(() => {
                hideTyping();
                const response = getAIResponse(text);
                addMessage(response, 'bot');
            }, 1500);
        }
    };
    
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    // Quick replies
    quickReplies.forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.getAttribute('data-message');
            addMessage(message, 'user');
            
            showTyping();
            setTimeout(() => {
                hideTyping();
                const response = getAIResponse(message);
                addMessage(response, 'bot');
            }, 1500);
        });
    });
    
    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}`;
        
        const now = new Date();
        const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas ${type === 'bot' ? 'fa-robot' : 'fa-user'}"></i>
            </div>
            <div class="message-content">
                <p>${text}</p>
                <span class="message-time">${time}</span>
            </div>
        `;
        
        messages.appendChild(messageDiv);
        messages.scrollTop = messages.scrollHeight;
    }
    
    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message bot typing-message';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        messages.appendChild(typingDiv);
        messages.scrollTop = messages.scrollHeight;
    }
    
    function hideTyping() {
        const typing = messages.querySelector('.typing-message');
        if (typing) typing.remove();
    }
    
    function getAIResponse(query) {
        const lowerQuery = query.toLowerCase();
        
        // AI Responses based on query
        const responses = {
            services: "We offer comprehensive IT solutions including:\n\n🌐 **Web Development** - Custom websites and web apps\n🤖 **AI & ML** - Intelligent automation solutions\n☁️ **Cloud Services** - AWS, Azure, GCP expertise\n📱 **Mobile Apps** - iOS & Android development\n🔒 **Cybersecurity** - Complete security solutions\n💡 **IT Consulting** - Strategic technology guidance\n\nWould you like to know more about any specific service?",
            
            quote: "I'd be happy to help you get a quote! 📋\n\nPlease share:\n1. Your project requirements\n2. Estimated timeline\n3. Your contact details\n\nOr fill out our contact form and our team will reach out within 24 hours!",
            
            support: "Our support team is here to help! 🛠️\n\nYou can reach us through:\n📧 Email: info@offket.com\n📞 Phone: +91 XXXXX XXXXX\n\nOur team typically responds within 2-4 business hours.",
            
            ai: "AI can transform your business in many ways! 🚀\n\n• **Customer Service** - 24/7 AI chatbots\n• **Data Analytics** - Predictive insights\n• **Automation** - Streamline workflows\n• **Quality Control** - Computer vision\n\nWant to discuss how AI can help your specific use case?",
            
            project: "Exciting! Let's get started on your project! 🎯\n\nHere's our process:\n1. **Discovery** - Understanding your needs\n2. **Planning** - Creating the roadmap\n3. **Development** - Building your solution\n4. **Testing** - Ensuring quality\n5. **Launch** - Going live!\n\nPlease fill out the contact form or share your project details here!",
            
            default: "Thank you for your message! 😊\n\nI'm Offket's AI Assistant and I'm here to help you with:\n• Information about our services\n• Getting a project quote\n• Technical support queries\n• General inquiries\n\nHow can I assist you today?"
        };
        
        if (lowerQuery.includes('service') || lowerQuery.includes('offer') || lowerQuery.includes('what do you')) {
            return responses.services;
        } else if (lowerQuery.includes('quote') || lowerQuery.includes('price') || lowerQuery.includes('cost')) {
            return responses.quote;
        } else if (lowerQuery.includes('support') || lowerQuery.includes('help') || lowerQuery.includes('contact')) {
            return responses.support;
        } else if (lowerQuery.includes('ai') || lowerQuery.includes('artificial') || lowerQuery.includes('machine learning')) {
            return responses.ai;
        } else if (lowerQuery.includes('project') || lowerQuery.includes('start') || lowerQuery.includes('build')) {
            return responses.project;
        } else {
            return responses.default;
        }
    }
}

/* =====================================================
   AI DEMO SECTION
   ===================================================== */
function initAIDemo() {
    const demoContent = document.getElementById('aiDemo');
    const quickActions = document.querySelectorAll('.quick-action-btn');
    
    quickActions.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            
            // Add user message
            const userMessage = document.createElement('div');
            userMessage.className = 'demo-message user';
            userMessage.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="message-text">${query}</div>
            `;
            demoContent.appendChild(userMessage);
            
            // Add bot response after delay
            setTimeout(() => {
                const botMessage = document.createElement('div');
                botMessage.className = 'demo-message bot';
                
                let response = '';
                if (query.includes('services')) {
                    response = "We offer Web Development, AI & Machine Learning, Cloud Services, Mobile Apps, Cybersecurity, and IT Consulting. Each service is tailored to meet your specific business needs.";
                } else if (query.includes('AI')) {
                    response = "AI can automate tasks, provide 24/7 customer support through chatbots, analyze data for insights, and optimize your business processes for better efficiency and growth.";
                } else if (query.includes('project')) {
                    response = "Great choice! Please fill out our contact form below, and our team will schedule a consultation to discuss your project requirements and provide a customized solution.";
                }
                
                botMessage.innerHTML = `
                    <div class="message-avatar">
                        <i class="fas fa-robot"></i>
                    </div>
                    <div class="message-text">${response}</div>
                `;
                demoContent.appendChild(botMessage);
                demoContent.scrollTop = demoContent.scrollHeight;
            }, 1000);
            
            demoContent.scrollTop = demoContent.scrollHeight;
        });
    });
}

/* =====================================================
   CONTACT FORM
   ===================================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset errors
        clearErrors();
        
        // Validate
        let isValid = true;
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const message = document.getElementById('message');
        
        // Name validation
        if (name.value.trim().length < 2) {
            showError('nameError', 'Please enter a valid name');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Phone validation (optional but if provided, validate)
        if (phone.value.trim()) {
            const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,9}$/;
            if (!phoneRegex.test(phone.value.trim())) {
                showError('phoneError', 'Please enter a valid phone number');
                isValid = false;
            }
        }
        
        // Message validation
        if (message.value.trim().length < 10) {
            showError('messageError', 'Please enter a message (at least 10 characters)');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                form.style.display = 'none';
                formSuccess.classList.add('show');
                
                // Reset form
                form.reset();
                submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
                submitBtn.disabled = false;
                
                // Show form again after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.remove('show');
                    form.style.display = 'block';
                }, 5000);
            }, 1500);
        }
    });
    
    function showError(elementId, message) {
        document.getElementById(elementId).textContent = message;
    }
    
    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
    }
}

/* =====================================================
   BACK TO TOP
   ===================================================== */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* =====================================================
   UTILITY FUNCTIONS
   ===================================================== */

// Update office location when provided
function updateOfficeLocation(location) {
    const locationElement = document.getElementById('officeLocation');
    if (locationElement) {
        locationElement.textContent = location;
    }
}

// Update Instagram link when provided
function updateInstagramLink(url) {
    const instagramLink = document.getElementById('instagramLink');
    if (instagramLink) {
        instagramLink.href = url;
    }
}

// Export functions for external use
window.OffketUtils = {
    updateOfficeLocation,
    updateInstagramLink
};
