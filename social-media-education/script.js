// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const scrollToTopBtn = document.createElement('button');
const startQuizBtn = document.getElementById('start-quiz');
const quizQuestions = document.getElementById('quiz-questions');
const quizResults = document.getElementById('quiz-results');

// Quiz Data
const quizData = [
    {
        question: "What is the primary purpose of social media in daily communication?",
        options: [
            "Sharing personal photos and updates",
            "Connecting with friends and family",
            "Promoting businesses",
            "Watching entertainment content"
        ],
        correct: 1
    },
    {
        question: "Which social media use helps people stay informed about current events?",
        options: [
            "Entertainment and gaming",
            "News and information sharing",
            "Business networking",
            "Educational content"
        ],
        correct: 1
    },
    {
        question: "How does social media support professional networking?",
        options: [
            "Through gaming communities",
            "Via entertainment content",
            "Through platforms like LinkedIn",
            "By sharing personal photos"
        ],
        correct: 2
    },
    {
        question: "What role does social media play in education?",
        options: [
            "Only for entertainment",
            "Connecting students and teachers",
            "Just for business promotion",
            "Exclusively for news sharing"
        ],
        correct: 1
    },
    {
        question: "How can social media contribute to community building?",
        options: [
            "By creating isolated experiences",
            "Through interest-based groups and discussions",
            "Only through business connections",
            "Exclusively for personal use"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initScrollToTop();
    initSmoothScrolling();
    initMobileMenu();
    initScrollAnimations();
    initQuiz();
});

// Mobile Menu Toggle
function initMobileMenu() {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll to Top Button
function initScrollToTop() {
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollToTopBtn);

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
}

// Scroll Animations
function initScrollAnimations() {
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

    // Observe all content cards
    document.querySelectorAll('.content-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Quiz Functionality
function initQuiz() {
    startQuizBtn.addEventListener('click', startQuiz);

    function startQuiz() {
        document.querySelector('.quiz-card').style.display = 'none';
        quizQuestions.style.display = 'block';
        currentQuestion = 0;
        score = 0;
        userAnswers = [];
        showQuestion();
    }

    function showQuestion() {
        if (currentQuestion >= quizData.length) {
            showResults();
            return;
        }

        const question = quizData[currentQuestion];
        quizQuestions.innerHTML = `
            <div class="quiz-question">
                <h4>Question ${currentQuestion + 1} of ${quizData.length}</h4>
                <p>${question.question}</p>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <div class="quiz-option" data-index="${index}">${option}</div>
                    `).join('')}
                </div>
                <div class="quiz-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(currentQuestion + 1) / quizData.length * 100}%"></div>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners to options
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', selectAnswer);
        });
    }

    function selectAnswer(e) {
        const selectedIndex = parseInt(e.target.dataset.index);
        const question = quizData[currentQuestion];

        // Remove previous selection
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.classList.remove('selected');
        });

        // Mark selected option
        e.target.classList.add('selected');

        // Store answer
        userAnswers[currentQuestion] = selectedIndex;

        // Check if answer is correct
        if (selectedIndex === question.correct) {
            score++;
        }

        // Move to next question after a short delay
        setTimeout(() => {
            currentQuestion++;
            showQuestion();
        }, 1000);
    }

    function showResults() {
        quizQuestions.style.display = 'none';
        quizResults.style.display = 'block';

        const percentage = Math.round((score / quizData.length) * 100);
        let resultMessage = '';
        let resultClass = '';

        if (percentage >= 80) {
            resultMessage = 'Excellent! You have a great understanding of social media uses.';
            resultClass = 'excellent';
        } else if (percentage >= 60) {
            resultMessage = 'Good job! You understand most aspects of social media usage.';
            resultClass = 'good';
        } else if (percentage >= 40) {
            resultMessage = 'Not bad! There\'s room for learning more about social media.';
            resultClass = 'fair';
        } else {
            resultMessage = 'Keep learning! Social media has many important uses in daily life.';
            resultClass = 'needs-improvement';
        }

        quizResults.innerHTML = `
            <h3>Quiz Complete!</h3>
            <div class="result-score ${resultClass}">
                <div class="score-circle">
                    <span class="score-number">${percentage}%</span>
                    <span class="score-label">Score</span>
                </div>
            </div>
            <p class="result-message">${resultMessage}</p>
            <p>You got ${score} out of ${quizData.length} questions correct.</p>
            <div class="result-actions">
                <button onclick="location.reload()" class="quiz-btn">Take Quiz Again</button>
                <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" class="quiz-btn secondary">Back to Top</button>
            </div>
        `;
    }
}

// Add some interactive features
function addInteractiveFeatures() {
    // Add hover effects to cards
    document.querySelectorAll('.content-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
}

// Initialize additional features
addInteractiveFeatures();

// Add loading animation for quiz
function showLoading(element, duration = 2000) {
    element.innerHTML = '<div class="loading"></div> Loading...';
    return new Promise(resolve => {
        setTimeout(() => {
            resolve();
        }, duration);
    });
}

// Add keyboard navigation for quiz
document.addEventListener('keydown', (e) => {
    if (quizQuestions.style.display === 'block') {
        const options = document.querySelectorAll('.quiz-option');
        if (e.key >= '1' && e.key <= options.length.toString()) {
            const index = parseInt(e.key) - 1;
            if (options[index]) {
                options[index].click();
            }
        }
    }
});

// Add some statistics animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseFloat(stat.textContent);
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = current.toFixed(target % 1 === 0 ? 0 : 1);
        }, 20);
    });
}

// Trigger stats animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}