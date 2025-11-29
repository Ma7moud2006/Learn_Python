// Theme and Language Management
class AppManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'dark-mode';
        this.currentLanguage = localStorage.getItem('language') || 'ar';
        this.progress = JSON.parse(localStorage.getItem('progress')) || {
            lessons: 0,
            examples: 0,
            quizzes: 0,
            totalProgress: 0
        };
        this.init();
    }

    init() {
        this.applyTheme();
        this.applyLanguage();
        this.setupEventListeners();
        this.updateProgressDisplay();
    }

    applyTheme() {
        document.body.className = this.currentTheme;
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.textContent = this.currentTheme === 'dark-mode' ? '🌙' : '☀️';
        }
        localStorage.setItem('theme', this.currentTheme);
    }

    applyLanguage() {
        document.body.dir = this.currentLanguage === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = this.currentLanguage;
        
        // Update all elements with data attributes
        document.querySelectorAll('[data-ar][data-en]').forEach(element => {
            element.textContent = element.getAttribute(`data-${this.currentLanguage}`);
        });

        const langBtn = document.getElementById('languageToggle');
        if (langBtn) {
            langBtn.textContent = this.currentLanguage === 'ar' ? 'En' : 'ع';
        }
        localStorage.setItem('language', this.currentLanguage);
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark-mode' ? 'light-mode' : 'dark-mode';
        this.applyTheme();
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'ar' ? 'en' : 'ar';
        this.applyLanguage();
    }

    updateProgress(type, value) {
        this.progress[type] = value;
        this.calculateTotalProgress();
        this.updateProgressDisplay();
        this.saveProgress();
    }

    calculateTotalProgress() {
        const totalItems = 25; // 5 lessons + 15 examples + 5 quizzes
        const completedItems = this.progress.lessons + this.progress.examples + this.progress.quizzes;
        this.progress.totalProgress = Math.round((completedItems / totalItems) * 100);
    }

    updateProgressDisplay() {
        const progressFill = document.querySelector('.progress-fill');
        const progressPercent = document.querySelector('.progress-percent');
        const lessonStat = document.querySelector('.stat-item:nth-child(1) .stat-value');
        const exampleStat = document.querySelector('.stat-item:nth-child(2) .stat-value');
        const quizStat = document.querySelector('.stat-item:nth-child(3) .stat-value');

        if (progressFill) {
            progressFill.style.width = `${this.progress.totalProgress}%`;
        }
        if (progressPercent) {
            progressPercent.textContent = `${this.progress.totalProgress}%`;
        }
        if (lessonStat) {
            lessonStat.textContent = `${this.progress.lessons}/5`;
        }
        if (exampleStat) {
            exampleStat.textContent = `${this.progress.examples}/15`;
        }
        if (quizStat) {
            quizStat.textContent = `${this.progress.quizzes}/5`;
        }
    }

    saveProgress() {
        localStorage.setItem('progress', JSON.stringify(this.progress));
    }

    setupEventListeners() {
        const themeBtn = document.getElementById('themeToggle');
        const langBtn = document.getElementById('languageToggle');

        if (themeBtn) {
            themeBtn.addEventListener('click', () => this.toggleTheme());
        }
        if (langBtn) {
            langBtn.addEventListener('click', () => this.toggleLanguage());
        }
    }
}

// Python Code Execution
class PythonRunner {
    constructor() {
        this.setupCodeEditors();
    }

    setupCodeEditors() {
        // Setup for examples page
        document.querySelectorAll('.example-code').forEach((example, index) => {
            const runButton = example.querySelector('.run-code-btn');
            const outputDiv = example.querySelector('.code-output');
            const codeElement = example.querySelector('code');
            
            if (runButton && outputDiv && codeElement) {
                runButton.addEventListener('click', () => {
                    this.executePythonCode(codeElement.textContent, outputDiv, runButton);
                });
            }
        });

        // Setup for lessons page
        document.querySelectorAll('.code-editor').forEach(editor => {
            const runButton = editor.querySelector('.run-btn');
            const outputDiv = editor.querySelector('.output-result');
            const codeTextarea = editor.querySelector('.code-input');
            
            if (runButton && outputDiv && codeTextarea) {
                runButton.addEventListener('click', () => {
                    this.executePythonCode(codeTextarea.value, outputDiv, runButton);
                });
            }
        });
    }

    executePythonCode(code, outputElement, button) {
        // Save original button text
        const originalText = button.textContent;
        
        // Show loading state
        button.textContent = '⚡ جاري التشغيل...';
        button.disabled = true;
        
        // Clear previous output
        outputElement.innerHTML = '';
        outputElement.className = 'code-output loading';

        // Simulate Python execution (in real implementation, use Skulpt or Pyodide)
        setTimeout(() => {
            try {
                const result = this.simulatePythonExecution(code);
                outputElement.innerHTML = `<pre>${result}</pre>`;
                outputElement.className = 'code-output success';
                
                // Show success animation
                this.showAnimation(button, 'success');
                
            } catch (error) {
                outputElement.innerHTML = `<pre class="error">Error: ${error.message}</pre>`;
                outputElement.className = 'code-output error';
                
                // Show error animation
                this.showAnimation(button, 'error');
            }
            
            // Restore button
            button.textContent = originalText;
            button.disabled = false;
        }, 1000);
    }

    simulatePythonExecution(code) {
        // Simple Python code simulation
        const commands = {
            'print': (content) => content,
            'input': () => 'User Input Simulation',
            'math': {
                'sqrt': (num) => Math.sqrt(num)
            }
        };

        // Extract print statements
        const printStatements = code.match(/print\(([^)]+)\)/g) || [];
        let output = '';

        printStatements.forEach(statement => {
            const content = statement.match(/print\(([^)]+)\)/)[1];
            
            // Evaluate simple expressions
            try {
                // Remove quotes and evaluate basic math
                let result = content.replace(/['"]/g, '');
                
                // Basic arithmetic evaluation
                if (result.match(/[\d+\-*/\s().]+/)) {
                    try {
                        result = eval(result);
                    } catch (e) {
                        // Keep original if evaluation fails
                    }
                }
                
                output += result + '\n';
            } catch (error) {
                output += content + '\n';
            }
        });

        return output || 'No output generated';
    }

    showAnimation(element, type) {
        if (type === 'success') {
            element.classList.add('confetti-animation');
            setTimeout(() => element.classList.remove('confetti-animation'), 1000);
        } else {
            element.classList.add('shake-animation');
            setTimeout(() => element.classList.remove('shake-animation'), 500);
        }
    }
}

// Quiz Management
class QuizManager {
    constructor() {
        this.questions = {
            variables: [
                {
                    question: "ما هو الإخراج الناتج عن الكود التالي؟\nx = 5\ny = 3\nprint(x + y)",
                    options: ["8", "53", "5+3", "Error"],
                    correct: 0,
                    type: "mcq"
                },
                {
                    question: "أي من التالي يعتبر اسم متغير صالح في Python؟",
                    options: ["my-var", "123var", "_myvar", "my var"],
                    correct: 2,
                    type: "mcq"
                }
            ],
            operators: [
                {
                    question: "ما ناتج العملية: 10 // 3",
                    options: ["3.33", "3", "1", "4"],
                    correct: 1,
                    type: "mcq"
                },
                {
                    question: "رتب الخطوات لحساب متوسط ثلاثة أرقام",
                    steps: [
                        "جمع الأرقام الثلاثة",
                        "قسمة الناتج على 3",
                        "تخزين الناتج في متغير",
                        "طباعة النتيجة"
                    ],
                    correctOrder: [0, 1, 2, 3],
                    type: "ordering"
                }
            ]
        };
        
        this.currentScore = 0;
        this.currentQuestion = 0;
        this.currentCategory = '';
        this.init();
    }

    init() {
        this.setupQuizEventListeners();
    }

    setupQuizEventListeners() {
        const categoryButtons = document.querySelectorAll('.quiz-category');
        const startButtons = document.querySelectorAll('.start-quiz-btn');
        const nextButtons = document.querySelectorAll('.next-question-btn');
        const submitButtons = document.querySelectorAll('.submit-quiz-btn');

        categoryButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.selectCategory(e.target.dataset.category));
        });

        startButtons.forEach(btn => {
            btn.addEventListener('click', () => this.startQuiz());
        });

        nextButtons.forEach(btn => {
            btn.addEventListener('click', () => this.nextQuestion());
        });

        submitButtons.forEach(btn => {
            btn.addEventListener('click', () => this.submitQuiz());
        });
    }

    selectCategory(category) {
        this.currentCategory = category;
        document.querySelectorAll('.quiz-category').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        
        // Show start button
        document.querySelector('.quiz-start-section').classList.add('active');
    }

    startQuiz() {
        if (!this.currentCategory) return;
        
        this.currentScore = 0;
        this.currentQuestion = 0;
        
        document.querySelector('.quiz-start-section').classList.remove('active');
        document.querySelector('.quiz-questions').classList.add('active');
        
        this.displayQuestion();
    }

    displayQuestion() {
        const questions = this.questions[this.currentCategory];
        if (!questions || this.currentQuestion >= questions.length) {
            this.endQuiz();
            return;
        }

        const question = questions[this.currentQuestion];
        const questionElement = document.querySelector('.question-container');
        
        let questionHTML = '';
        
        if (question.type === 'mcq') {
            questionHTML = `
                <div class="question-text">${question.question}</div>
                <div class="options-grid">
                    ${question.options.map((option, index) => `
                        <div class="option-card" data-index="${index}">
                            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                            <span class="option-text">${option}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (question.type === 'ordering') {
            questionHTML = `
                <div class="question-text">${question.question}</div>
                <div class="ordering-container">
                    ${question.steps.map((step, index) => `
                        <div class="step-item" data-index="${index}">
                            <span class="step-number">${index + 1}</span>
                            <span class="step-text">${step}</span>
                            <span class="step-controls">
                                <button class="step-up">⬆</button>
                                <button class="step-down">⬇</button>
                            </span>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        questionElement.innerHTML = questionHTML;
        this.setupQuestionEventListeners();
        
        // Update progress
        document.querySelector('.quiz-progress').textContent = 
            `${this.currentQuestion + 1}/${questions.length}`;
    }

    setupQuestionEventListeners() {
        // MCQ options
        document.querySelectorAll('.option-card').forEach(option => {
            option.addEventListener('click', () => this.selectOption(option));
        });

        // Ordering controls
        document.querySelectorAll('.step-up').forEach(btn => {
            btn.addEventListener('click', (e) => this.moveStep(e.target, -1));
        });

        document.querySelectorAll('.step-down').forEach(btn => {
            btn.addEventListener('click', (e) => this.moveStep(e.target, 1));
        });
    }

    selectOption(optionElement) {
        // Remove previous selection
        document.querySelectorAll('.option-card').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Select new option
        optionElement.classList.add('selected');
        
        // Enable next button
        document.querySelector('.next-question-btn').disabled = false;
    }

    moveStep(button, direction) {
        const stepItem = button.closest('.step-item');
        const container = stepItem.parentElement;
        const currentIndex = Array.from(container.children).indexOf(stepItem);
        const newIndex = currentIndex + direction;
        
        if (newIndex >= 0 && newIndex < container.children.length) {
            if (direction === -1) {
                container.insertBefore(stepItem, container.children[newIndex]);
            } else {
                container.insertBefore(stepItem, container.children[newIndex + 1]);
            }
        }
    }

    checkAnswer() {
        const questions = this.questions[this.currentCategory];
        const question = questions[this.currentQuestion];
        
        if (question.type === 'mcq') {
            const selectedOption = document.querySelector('.option-card.selected');
            if (!selectedOption) return false;
            
            const selectedIndex = parseInt(selectedOption.dataset.index);
            return selectedIndex === question.correct;
            
        } else if (question.type === 'ordering') {
            const currentOrder = Array.from(document.querySelectorAll('.step-item'))
                .map(item => parseInt(item.dataset.index));
            return JSON.stringify(currentOrder) === JSON.stringify(question.correctOrder);
        }
        
        return false;
    }

    nextQuestion() {
        const isCorrect = this.checkAnswer();
        
        if (isCorrect) {
            this.currentScore++;
            this.showFeedback('صحيح! 🎉', 'success');
        } else {
            this.showFeedback('غير صحيح، حاول مرة أخرى! 💡', 'error');
            return; // Don't proceed if wrong
        }
        
        this.currentQuestion++;
        
        setTimeout(() => {
            this.hideFeedback();
            this.displayQuestion();
        }, 1500);
    }

    showFeedback(message, type) {
        const feedbackElement = document.querySelector('.quiz-feedback');
        feedbackElement.textContent = message;
        feedbackElement.className = `quiz-feedback ${type}`;
        feedbackElement.classList.add('show');
    }

    hideFeedback() {
        document.querySelector('.quiz-feedback').classList.remove('show');
    }

    endQuiz() {
        const totalQuestions = this.questions[this.currentCategory].length;
        const scorePercentage = Math.round((this.currentScore / totalQuestions) * 100);
        
        document.querySelector('.quiz-questions').classList.remove('active');
        document.querySelector('.quiz-results').classList.add('active');
        
        document.querySelector('.final-score').textContent = `${this.currentScore}/${totalQuestions}`;
        document.querySelector('.score-percentage').textContent = `${scorePercentage}%`;
        
        // Update progress in main app
        if (typeof appManager !== 'undefined') {
            appManager.updateProgress('quizzes', Math.max(appManager.progress.quizzes, this.currentScore));
        }
        
        // Show appropriate message
        let message = '';
        if (scorePercentage >= 80) {
            message = 'ممتاز! 👏 أنت على الطريق الصحيح';
        } else if (scorePercentage >= 60) {
            message = 'جيد جداً! 👍 استمر في التعلم';
        } else {
            message = 'لا بأس! 💪 استمر في الممارسة';
        }
        
        document.querySelector('.score-message').textContent = message;
    }

    submitQuiz() {
        // Reset quiz
        document.querySelector('.quiz-results').classList.remove('active');
        document.querySelector('.quiz-category').classList.remove('active');
        document.querySelector('.quiz-start-section').classList.remove('active');
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize app manager
    window.appManager = new AppManager();
    
    // Initialize Python runner if on examples or lessons page
    if (document.querySelector('.example-code') || document.querySelector('.code-editor')) {
        window.pythonRunner = new PythonRunner();
    }
    
    // Initialize quiz manager if on quiz page
    if (document.querySelector('.quiz-container')) {
        window.quizManager = new QuizManager();
    }
    
    // Add fade-in animation to all sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section, .feature-card, .progress-dashboard').forEach(el => {
        observer.observe(el);
    });
});

// Utility functions
function formatCode(code) {
    return code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function generateConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.background = getRandomColor();
        confettiContainer.appendChild(confetti);
    }
    
    setTimeout(() => {
        confettiContainer.remove();
    }, 3000);
}

function getRandomColor() {
    const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
    return colors[Math.floor(Math.random() * colors.length)];
}



// Load and display progress on main page
function loadCourseProgress() {
    const progressData = JSON.parse(localStorage.getItem('courseProgress')) || {
        completed: 0,
        total: 5,
        percentage: 0,
        visited: 0
    };
    
    // Update progress elements
    const progressFill = document.querySelector('.progress-fill');
    const progressPercent = document.querySelector('.progress-percent');
    const lessonStat = document.querySelector('.stat-item:nth-child(1) .stat-value');
    const exampleStat = document.querySelector('.stat-item:nth-child(2) .stat-value');
    const quizStat = document.querySelector('.stat-item:nth-child(3) .stat-value');
    
    if (progressFill) {
        progressFill.style.width = `${progressData.percentage}%`;
    }
    if (progressPercent) {
        progressPercent.textContent = `${progressData.percentage}%`;
    }
    if (lessonStat) {
        lessonStat.textContent = `${progressData.completed}/${progressData.total}`;
    }
    
    console.log('📊 Course progress loaded:', progressData.percentage + '%');
}

// Call this when main page loads
document.addEventListener('DOMContentLoaded', function() {
    loadCourseProgress();
    
    // Also update progress when coming back from other pages
    setTimeout(loadCourseProgress, 100);
});



document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop();
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        
        // تحديد العنصر النشط حسب الصفحة الحالية
        if (linkHref === currentPage) {
            link.classList.add('active');
        }
        
        // إضافة event listener للكلicks
        link.addEventListener('click', function(e) {
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

