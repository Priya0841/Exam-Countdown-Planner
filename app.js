// Exam Countdown Planner Application

/**
 * Exam class representing an exam entry
 */
class Exam {
    constructor(name, date) {
        this.id = Date.now().toString() + Math.random().toString(36).substring(2, 11);
        this.name = name.trim();
        this.date = date; // ISO date string (YYYY-MM-DD)
        this.timestamp = Date.now();
    }
}

/**
 * StorageManager handles all LocalStorage operations
 */
class StorageManager {
    constructor() {
        this.EXAMS_KEY = 'exam-planner-exams';
        this.THEME_KEY = 'exam-planner-theme';
    }

    /**
     * Save exams array to LocalStorage
     * @param {Array<Exam>} exams - Array of exam objects
     */
    saveExams(exams) {
        try {
            const examsJSON = JSON.stringify(exams);
            localStorage.setItem(this.EXAMS_KEY, examsJSON);
        } catch (error) {
            console.error('Failed to save exams to LocalStorage:', error);
            throw new Error('Storage unavailable or quota exceeded');
        }
    }

    /**
     * Load exams array from LocalStorage
     * @returns {Array<Exam>} Array of exam objects
     */
    loadExams() {
        try {
            const examsJSON = localStorage.getItem(this.EXAMS_KEY);
            if (!examsJSON) {
                return [];
            }
            const examsData = JSON.parse(examsJSON);
            // Validate data structure
            if (!Array.isArray(examsData)) {
                console.warn('Corrupted exam data, clearing storage');
                localStorage.removeItem(this.EXAMS_KEY);
                return [];
            }
            return examsData;
        } catch (error) {
            console.error('Failed to load exams from LocalStorage:', error);
            // Clear corrupted data
            localStorage.removeItem(this.EXAMS_KEY);
            return [];
        }
    }

    /**
     * Save theme preference to LocalStorage
     * @param {string} theme - Theme name ('light' or 'dark')
     */
    saveTheme(theme) {
        try {
            localStorage.setItem(this.THEME_KEY, theme);
        } catch (error) {
            console.error('Failed to save theme to LocalStorage:', error);
        }
    }

    /**
     * Load theme preference from LocalStorage
     * @returns {string} Theme name ('light' or 'dark')
     */
    loadTheme() {
        try {
            const theme = localStorage.getItem(this.THEME_KEY);
            return theme || 'light';
        } catch (error) {
            console.error('Failed to load theme from LocalStorage:', error);
            return 'light';
        }
    }
}

/**
 * ExamManager handles exam business logic
 */
class ExamManager {
    constructor(storageManager) {
        this.storageManager = storageManager;
        this.exams = [];
    }

    /**
     * Add a new exam with validation
     * @param {string} name - Exam name
     * @param {string} date - Exam date (YYYY-MM-DD)
     * @returns {boolean} Success status
     */
    addExam(name, date) {
        // Validate name (non-empty after trimming)
        const trimmedName = name.trim();
        if (!trimmedName) {
            return false;
        }

        // Validate date (must be today or future)
        const examDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        examDate.setHours(0, 0, 0, 0);

        if (examDate < today) {
            return false;
        }

        // Create and add exam
        const exam = new Exam(trimmedName, date);
        this.exams.push(exam);
        
        // Save to storage
        this.storageManager.saveExams(this.exams);
        
        return true;
    }

    /**
     * Delete an exam by ID
     * @param {string} id - Exam ID
     */
    deleteExam(id) {
        this.exams = this.exams.filter(exam => exam.id !== id);
        this.storageManager.saveExams(this.exams);
    }

    /**
     * Get all exams
     * @returns {Array<Exam>} Array of exams
     */
    getExams() {
        return this.exams;
    }

    /**
     * Calculate days remaining until exam date
     * @param {string} examDate - Exam date (YYYY-MM-DD)
     * @returns {number} Days remaining
     */
    calculateDaysRemaining(examDate) {
        const exam = new Date(examDate);
        const today = new Date();
        
        // Reset time to midnight for accurate day calculation
        exam.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);
        
        const diffTime = exam - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return diffDays;
    }

    /**
     * Get urgency level based on days remaining
     * @param {number} daysRemaining - Days until exam
     * @returns {string} Urgency level ('green', 'yellow', or 'red')
     */
    getUrgencyLevel(daysRemaining) {
        if (daysRemaining > 10) {
            return 'green';
        } else if (daysRemaining >= 3) {
            return 'yellow';
        } else {
            return 'red';
        }
    }

    /**
     * Sort exams by date (ascending - nearest first)
     */
    sortExamsByDate() {
        this.exams.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return dateA - dateB;
        });
    }
}

/**
 * UIController handles DOM manipulation and rendering
 */
class UIController {
    constructor(examManager) {
        this.examManager = examManager;
        this.examListContainer = document.getElementById('exam-list');
    }

    /**
     * Render the complete exam list
     */
    renderExamList() {
        // Clear container
        this.examListContainer.innerHTML = '';

        const exams = this.examManager.getExams();

        // Show empty state if no exams
        if (exams.length === 0) {
            this.examListContainer.innerHTML = `
                <div class="empty-state">
                    <p>No exams added yet. Add your first exam to get started!</p>
                </div>
            `;
            return;
        }

        // Sort exams before rendering
        this.examManager.sortExamsByDate();

        // Render each exam card
        exams.forEach(exam => {
            const card = this.renderExamCard(exam);
            this.examListContainer.appendChild(card);
        });
    }

    /**
     * Render a single exam card
     * @param {Exam} exam - Exam object
     * @returns {HTMLElement} Exam card element
     */
    renderExamCard(exam) {
        const daysRemaining = this.examManager.calculateDaysRemaining(exam.date);
        const urgencyLevel = this.examManager.getUrgencyLevel(daysRemaining);

        const card = document.createElement('div');
        card.className = `exam-card urgency-${urgencyLevel}`;
        card.dataset.examId = exam.id;

        // Format countdown text
        let countdownText;
        if (daysRemaining < 0) {
            countdownText = 'Exam Passed';
        } else if (daysRemaining === 0) {
            countdownText = 'Today';
        } else if (daysRemaining === 1) {
            countdownText = '1 day';
        } else {
            countdownText = `${daysRemaining} days`;
        }

        card.innerHTML = `
            <div class="urgency-bar"></div>
            <div class="exam-content">
                <h3 class="exam-name">${this.escapeHtml(exam.name)}</h3>
                <p class="exam-date">Date: ${exam.date}</p>
                <p class="exam-countdown">Days Remaining: ${countdownText}</p>
            </div>
            <button class="delete-btn" data-exam-id="${exam.id}" aria-label="Delete ${this.escapeHtml(exam.name)}">
                🗑️
            </button>
        `;

        return card;
    }

    /**
     * Escape HTML to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Clear input fields
     */
    clearInputs() {
        document.getElementById('exam-name').value = '';
        document.getElementById('exam-date').value = '';
    }

    /**
     * Show error message
     * @param {string} message - Error message to display
     */
    showError(message) {
        const errorElement = document.getElementById('error-message');
        errorElement.textContent = message;
        errorElement.style.display = 'block';

        // Hide error after 3 seconds
        setTimeout(() => {
            errorElement.style.display = 'none';
        }, 3000);
    }

    /**
     * Setup form submission handler
     */
    setupFormHandler() {
        const form = document.getElementById('exam-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('exam-name').value;
            const date = document.getElementById('exam-date').value;

            const success = this.examManager.addExam(name, date);

            if (success) {
                this.clearInputs();
                this.renderExamList();
            } else {
                // Determine error message
                const trimmedName = name.trim();
                if (!trimmedName) {
                    this.showError('Exam name cannot be empty');
                } else {
                    this.showError('Exam date must be today or in the future');
                }
            }
        });
    }

    /**
     * Setup delete button handlers
     */
    setupDeleteHandlers() {
        this.examListContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn') || e.target.closest('.delete-btn')) {
                const button = e.target.classList.contains('delete-btn') ? e.target : e.target.closest('.delete-btn');
                const examId = button.dataset.examId;
                
                this.examManager.deleteExam(examId);
                this.renderExamList();
            }
        });
    }

    /**
     * Update all countdown displays
     */
    updateCountdowns() {
        this.renderExamList();
    }

    /**
     * Start automatic countdown updates
     */
    startCountdownUpdates() {
        // Update every 60 seconds
        setInterval(() => {
            this.updateCountdowns();
        }, 60000);
    }

    /**
     * Toggle between light and dark theme
     */
    toggleTheme() {
        const body = document.body;
        const themeIcon = document.querySelector('.theme-icon');
        
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            themeIcon.textContent = '🌙';
            this.examManager.storageManager.saveTheme('light');
        } else {
            body.classList.add('dark-theme');
            themeIcon.textContent = '☀️';
            this.examManager.storageManager.saveTheme('dark');
        }
    }

    /**
     * Setup theme toggle handler
     */
    setupThemeToggle() {
        const themeToggleBtn = document.getElementById('theme-toggle');
        themeToggleBtn.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    /**
     * Load and apply saved theme
     */
    loadTheme() {
        const savedTheme = this.examManager.storageManager.loadTheme();
        const body = document.body;
        const themeIcon = document.querySelector('.theme-icon');
        
        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
            themeIcon.textContent = '☀️';
        } else {
            body.classList.remove('dark-theme');
            themeIcon.textContent = '🌙';
        }
    }

    /**
     * Export exam schedule as image
     */
    async exportSchedule() {
        try {
            const examListSection = document.querySelector('.exam-list-section');
            
            if (!examListSection) {
                this.showError('Unable to export: exam list not found');
                return;
            }

            // Check if html2canvas is available
            if (typeof html2canvas === 'undefined') {
                this.showError('Export library not available');
                return;
            }

            // Generate canvas from exam list
            const canvas = await html2canvas(examListSection, {
                backgroundColor: getComputedStyle(document.body).getPropertyValue('--bg-color'),
                scale: 2 // Higher quality
            });

            // Convert to blob and download
            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `exam-schedule-${new Date().toISOString().split('T')[0]}.png`;
                link.click();
                URL.revokeObjectURL(url);
            });
        } catch (error) {
            console.error('Export failed:', error);
            this.showError('Failed to export schedule. Please try again.');
        }
    }

    /**
     * Setup export button handler
     */
    setupExportHandler() {
        const exportBtn = document.getElementById('export-btn');
        exportBtn.addEventListener('click', () => {
            this.exportSchedule();
        });
    }
}

/**
 * Initialize the application
 */
function initApp() {
    // Create instances
    const storageManager = new StorageManager();
    const examManager = new ExamManager(storageManager);
    const uiController = new UIController(examManager);

    // Load saved exams from LocalStorage
    const savedExams = storageManager.loadExams();
    examManager.exams = savedExams;

    // Load and apply saved theme
    uiController.loadTheme();

    // Render initial exam list
    uiController.renderExamList();

    // Setup all event listeners
    uiController.setupFormHandler();
    uiController.setupDeleteHandlers();
    uiController.setupThemeToggle();
    uiController.setupExportHandler();

    // Start countdown update interval
    uiController.startCountdownUpdates();

    // Return controller for potential external access
    return uiController;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

console.log('Exam Countdown Planner initialized');
