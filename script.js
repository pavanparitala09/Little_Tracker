// Global variables
let currentMood = null;
let selectedCareer = 'doctor';
let jumpCount = 0;
let quizProgress = 1;
let totalQuestions = 5;
let currentTab = 'home';
let isParentMode = false;

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    startCountdown();
    updateProgressBar();
});

// Initialize app functionality
function initializeApp() {
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });

    // Initialize mood tracking
    initializeMoodTracking();
    
    // Initialize career selection
    initializeCareerSelection();
}

// Switch between tabs
function switchTab(tabName) {
    // Don't allow switching to parent dashboard from tabs
    if (tabName === 'parent') {
        return;
    }
    
    // Hide all dashboards
    const dashboards = document.querySelectorAll('.dashboard');
    dashboards.forEach(dashboard => {
        dashboard.classList.remove('active');
    });
    
    // Remove active class from all nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected dashboard
    const selectedDashboard = document.getElementById(tabName + 'Dashboard');
    if (selectedDashboard) {
        selectedDashboard.classList.add('active');
    }
    
    // Add active class to selected nav item
    const selectedNavItem = document.querySelector(`[onclick="switchTab('${tabName}')"]`);
    if (selectedNavItem) {
        selectedNavItem.classList.add('active');
    }
    
    currentTab = tabName;
    isParentMode = false;
}

// Start countdown timer
function startCountdown() {
    // Set initial time (2 hours 45 minutes)
    let totalSeconds = 2 * 3600 + 45 * 60;
    
    const timer = setInterval(function() {
        totalSeconds--;
        
        if (totalSeconds <= 0) {
            clearInterval(timer);
            // Show quiz or physical activity when time runs out
            showTimeUpActivity();
            // Reset timer for demo purposes
            totalSeconds = 2 * 3600 + 45 * 60;
        }
        
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        
        // Update progress bar
        const progressPercentage = ((2 * 3600 + 45 * 60 - totalSeconds) / (2 * 3600 + 45 * 60)) * 100;
        updateProgressBar(progressPercentage);
        
    }, 1000);
}

// Show activity when time runs out
function showTimeUpActivity() {
    // Randomly choose between quiz and physical activity
    const activities = ['quiz', 'physical'];
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    
    if (randomActivity === 'quiz') {
        showQuiz();
    } else {
        showPhysicalActivity();
    }
}

// Update progress bar
function updateProgressBar(percentage = 65) {
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        progressFill.style.width = Math.min(percentage, 100) + '%';
    }
}

// Play game
function playGame(gameType) {
    const gameNames = {
        'math': 'Math Games',
        'puzzle': 'Puzzle Games',
        'art': 'Art & Colors',
        'science': 'Science Games'
    };
    
    // Show game feedback
    showGameFeedback(gameType, gameNames[gameType]);
    
    // After a delay, randomly show quiz or physical activity
    setTimeout(() => {
        const activities = ['quiz', 'physical'];
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        
        if (randomActivity === 'quiz') {
            showQuiz();
        } else {
            showPhysicalActivity();
        }
    }, 3000);
}

// Show game feedback
function showGameFeedback(gameType, gameName) {
    const gameIcons = {
        'math': '🧮',
        'puzzle': '🧩',
        'art': '🎨',
        'science': '🔬'
    };
    
    const feedback = document.createElement('div');
    feedback.className = 'game-feedback';
    feedback.innerHTML = `
        <div style="text-align: center;">
            <span style="font-size: 48px;">${gameIcons[gameType]}</span>
            <h4>Playing ${gameName}!</h4>
            <p>Have fun learning!</p>
        </div>
    `;
    
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        z-index: 1001;
        text-align: center;
        animation: fadeInScale 0.5s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 2500);
}

// Show quiz modal
function showQuiz() {
    const modal = document.getElementById('quizModal');
    modal.style.display = 'block';
    resetQuiz();
}

// Show physical activity modal
function showPhysicalActivity() {
    const modal = document.getElementById('physicalModal');
    modal.style.display = 'block';
    resetPhysicalActivity();
}

// Show video modal
function showVideo() {
    const modal = document.getElementById('videoModal');
    modal.style.display = 'block';
}

// Close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'none';
}

// Reset quiz state
function resetQuiz() {
    quizProgress = 1;
    updateQuizProgress();
    
    // Reset quiz options
    const quizOptions = document.querySelectorAll('.quiz-option');
    quizOptions.forEach(option => {
        option.classList.remove('correct', 'incorrect');
    });
}

// Select quiz answer
function selectAnswer(answer) {
    const quizOptions = document.querySelectorAll('.quiz-option');
    const selectedOption = event.target.closest('.quiz-option');
    
    // Remove previous selections
    quizOptions.forEach(option => {
        option.classList.remove('correct', 'incorrect');
    });
    
    // Check if answer is correct (C is correct for 7 + 5 = 12)
    if (answer === 'C') {
        selectedOption.classList.add('correct');
        showQuizFeedback('Correct! 🎉', 'Great job! You got it right.');
    } else {
        selectedOption.classList.add('incorrect');
        showQuizFeedback('Try Again! 💪', 'The correct answer is C) 12');
    }
    
    // Move to next question after delay
    setTimeout(() => {
        if (quizProgress < totalQuestions) {
            quizProgress++;
            updateQuizProgress();
            resetQuizOptions();
        } else {
            showQuizCompletion();
        }
    }, 2000);
}

// Reset quiz options
function resetQuizOptions() {
    const quizOptions = document.querySelectorAll('.quiz-option');
    quizOptions.forEach(option => {
        option.classList.remove('correct', 'incorrect');
    });
}

// Update quiz progress
function updateQuizProgress() {
    const progressText = document.querySelector('.quiz-progress span');
    const progressFill = document.querySelector('.quiz-progress-fill');
    
    if (progressText) {
        progressText.innerHTML = '<i class="fas fa-list-ol"></i> Question ' + quizProgress + ' of ' + totalQuestions;
    }
    
    if (progressFill) {
        const progressPercentage = (quizProgress / totalQuestions) * 100;
        progressFill.style.width = progressPercentage + '%';
    }
}

// Show quiz feedback
function showQuizFeedback(title, message) {
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = 'quiz-feedback';
    feedback.innerHTML = `
        <h4>${title}</h4>
        <p>${message}</p>
    `;
    
    // Style the feedback
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1001;
        text-align: center;
        animation: bounceIn 0.5s ease;
    `;
    
    document.body.appendChild(feedback);
    
    // Remove feedback after delay
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

// Show quiz completion
function showQuizCompletion() {
    setTimeout(() => {
        showQuizFeedback('Quiz Complete! 🎊', 'You finished all questions! Great work!');
        setTimeout(() => {
            closeModal('quizModal');
        }, 2000);
    }, 1000);
}

// Reset physical activity
function resetPhysicalActivity() {
    jumpCount = 0;
    document.getElementById('jumpCounter').textContent = jumpCount;
}

// Complete jump
function completeJump() {
    jumpCount++;
    document.getElementById('jumpCounter').textContent = jumpCount;
    
    // Add visual feedback
    const button = event.target;
    button.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
    
    // Check if target reached
    if (jumpCount >= 5) {
        showPhysicalActivityCompletion();
    }
}

// Show physical activity completion
function showPhysicalActivityCompletion() {
    const challengeBtn = document.querySelector('.challenge-btn');
    challengeBtn.innerHTML = '<i class="fas fa-trophy"></i> Challenge Complete! 🎉';
    challengeBtn.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
    challengeBtn.disabled = true;
    
    setTimeout(() => {
        closeModal('physicalModal');
        resetPhysicalActivity();
        challengeBtn.innerHTML = '<i class="fas fa-plus"></i> Complete Jump';
        challengeBtn.style.background = 'linear-gradient(135deg, #4ecdc4, #44a08d)';
        challengeBtn.disabled = false;
    }, 2000);
}

// Initialize mood tracking
function initializeMoodTracking() {
    // Load saved mood if exists
    const savedMood = localStorage.getItem('littleTrackMood');
    if (savedMood) {
        selectMood(savedMood);
    }
}

// Select mood
function selectMood(mood) {
    // Remove previous selection
    const moodOptions = document.querySelectorAll('.mood-option');
    moodOptions.forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked option
    const selectedOption = event.target;
    selectedOption.classList.add('selected');
    
    currentMood = mood;
    
    // Save mood to localStorage
    localStorage.setItem('littleTrackMood', mood);
    
    // Show mood selection feedback
    showMoodFeedback(mood);
    
    // Update parent dashboard if visible
    if (isParentMode) {
        updateMoodChart();
    }
}

// Show mood feedback
function showMoodFeedback(mood) {
    const moodEmojis = {
        'happy': '😊',
        'excited': '🤩',
        'curious': '🤔',
        'tired': '😴'
    };
    
    const moodText = {
        'happy': 'Happy',
        'excited': 'Excited',
        'curious': 'Curious',
        'tired': 'Tired'
    };
    
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = 'mood-feedback';
    feedback.innerHTML = `
        <span style="font-size: 48px;">${moodEmojis[mood]}</span>
        <p style="margin: 10px 0; font-weight: bold;">Feeling ${moodText[mood]}!</p>
    `;
    
    // Style the feedback
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        z-index: 1001;
        text-align: center;
        animation: fadeInScale 0.5s ease;
    `;
    
    document.body.appendChild(feedback);
    
    // Remove feedback after delay
    setTimeout(() => {
        feedback.remove();
    }, 1500);
}

// Initialize career selection
function initializeCareerSelection() {
    // Load saved career if exists
    const savedCareer = localStorage.getItem('littleTrackCareer');
    if (savedCareer) {
        selectCareer(savedCareer);
    }
}

// Select career
function selectCareer(career) {
    // Remove previous selection
    const careerOptions = document.querySelectorAll('.career-option');
    careerOptions.forEach(option => {
        option.classList.remove('active');
    });
    
    // Add selection to clicked option
    const selectedOption = event.target;
    selectedOption.classList.add('active');
    
    selectedCareer = career;
    
    // Save career to localStorage
    localStorage.setItem('littleTrackCareer', career);
    
    // Show career selection feedback
    showCareerFeedback(career);
}

// Show career feedback
function showCareerFeedback(career) {
    const careerIcons = {
        'doctor': '👨‍⚕️',
        'engineer': '👷‍♂️',
        'police': '👮‍♂️',
        'software': '💻'
    };
    
    const careerText = {
        'doctor': 'Doctor',
        'engineer': 'Engineer',
        'police': 'Police Officer',
        'software': 'Software Developer'
    };
    
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = 'career-feedback';
    feedback.innerHTML = `
        <span style="font-size: 48px;">${careerIcons[career]}</span>
        <p style="margin: 10px 0; font-weight: bold;">Career Theme: ${careerText[career]}</p>
        <p style="font-size: 14px; color: #666;">Videos and content will be tailored to this theme!</p>
    `;
    
    // Style the feedback
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        z-index: 1001;
        text-align: center;
        animation: fadeInScale 0.5s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    // Remove feedback after delay
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

// Show parent login modal
function showParentLogin() {
    const modal = document.getElementById('parentLoginModal');
    modal.style.display = 'block';
    
    // Focus on password input
    const passwordInput = document.getElementById('parentPassword');
    passwordInput.focus();
    
    // Add input event listener for password dots
    passwordInput.addEventListener('input', updatePasswordDots);
}

// Update password dots
function updatePasswordDots() {
    const password = document.getElementById('parentPassword').value;
    const dots = document.querySelectorAll('.dot');
    
    dots.forEach((dot, index) => {
        if (index < password.length) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Verify parent password
function verifyParentPassword() {
    const password = document.getElementById('parentPassword').value;
    
    // Demo password is 1234
    if (password === '1234') {
        // Switch to parent dashboard
        switchToParent();
        closeModal('parentLoginModal');
        
        // Clear password
        document.getElementById('parentPassword').value = '';
        updatePasswordDots();
        
        // Show success message
        showParentAccessSuccess();
    } else {
        // Show error message
        showParentAccessError();
    }
}

// Show parent access success
function showParentAccessSuccess() {
    const feedback = document.createElement('div');
    feedback.className = 'parent-access-success';
    feedback.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-check-circle" style="font-size: 48px; color: #48bb78; margin-bottom: 15px;"></i>
            <h4>Access Granted!</h4>
            <p>Welcome to Parent Dashboard</p>
        </div>
    `;
    
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        z-index: 1001;
        text-align: center;
        animation: fadeInScale 0.5s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

// Show parent access error
function showParentAccessError() {
    const feedback = document.createElement('div');
    feedback.className = 'parent-access-error';
    feedback.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-times-circle" style="font-size: 48px; color: #f56565; margin-bottom: 15px;"></i>
            <h4>Access Denied!</h4>
            <p>Incorrect password. Try again.</p>
        </div>
    `;
    
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        z-index: 1001;
        text-align: center;
        animation: fadeInScale 0.5s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

// Switch to parent dashboard
function switchToParent() {
    // Hide all dashboards
    const dashboards = document.querySelectorAll('.dashboard');
    dashboards.forEach(dashboard => {
        dashboard.classList.remove('active');
    });
    
    // Show parent dashboard
    const parentDashboard = document.getElementById('parentDashboard');
    if (parentDashboard) {
        parentDashboard.classList.add('active');
    }
    
    isParentMode = true;
    currentTab = 'parent';
    
    // Update parent dashboard
    updateParentDashboard();
}

// Switch back to child dashboard
function switchToChild() {
    // Hide parent dashboard
    const parentDashboard = document.getElementById('parentDashboard');
    if (parentDashboard) {
        parentDashboard.classList.remove('active');
    }
    
    // Show home dashboard
    const homeDashboard = document.getElementById('homeDashboard');
    if (homeDashboard) {
        homeDashboard.classList.add('active');
    }
    
    // Update nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    const homeNavItem = document.querySelector('[onclick="switchTab(\'home\')"]');
    if (homeNavItem) {
        homeNavItem.classList.add('active');
    }
    
    isParentMode = false;
    currentTab = 'home';
}

// Update parent dashboard
function updateParentDashboard() {
    updateMoodChart();
    updateRecentActivities();
}

// Update mood chart
function updateMoodChart() {
    // This would typically fetch data from a backend
    // For demo purposes, we'll use the current mood to update the chart
    if (currentMood) {
        const chartBars = document.querySelectorAll('.chart-bar');
        const todayIndex = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
        
        // Update today's bar based on current mood
        if (chartBars[todayIndex]) {
            const moodHeights = {
                'happy': '75%',
                'excited': '90%',
                'curious': '60%',
                'tired': '40%'
            };
            
            chartBars[todayIndex].style.height = moodHeights[currentMood] || '60%';
            chartBars[todayIndex].setAttribute('data-mood', currentMood.charAt(0).toUpperCase() + currentMood.slice(1));
        }
    }
}

// Update recent activities
function updateRecentActivities() {
    // This would typically fetch data from a backend
    // For demo purposes, we'll show static data
    console.log('Recent activities updated');
}

// Switch video category
function switchCategory(category) {
    // Remove active class from all tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Add active class to clicked tab
    const selectedTab = event.target;
    selectedTab.classList.add('active');
    
    // Here you would typically filter videos based on category
    console.log('Switched to category:', category);
}

// Play video
function playVideo(videoId) {
    // Here you would typically open the video player
    console.log('Playing video:', videoId);
    
    // For demo purposes, show a message
    showVideoFeedback(videoId);
}

// Show video feedback
function showVideoFeedback(videoId) {
    const videoTitles = {
        'heart': 'How the Heart Works',
        'plants': 'Plant Life Cycle',
        'solar': 'Solar System Facts',
        'animals': 'Amazing Animals'
    };
    
    const feedback = document.createElement('div');
    feedback.className = 'video-feedback';
    feedback.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-play-circle" style="font-size: 48px; color: #667eea; margin-bottom: 15px;"></i>
            <h4>Now Playing: ${videoTitles[videoId]}</h4>
            <p>Enjoy learning!</p>
        </div>
    `;
    
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        z-index: 1001;
        text-align: center;
        animation: fadeInScale 0.5s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 2000);
}

// Show notifications
function showNotifications() {
    const feedback = document.createElement('div');
    feedback.className = 'notification-feedback';
    feedback.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-bell" style="font-size: 48px; color: #ff6b6b; margin-bottom: 15px;"></i>
            <h4>Notifications</h4>
            <p>• New quiz available!</p>
            <p>• Achievement unlocked!</p>
            <p>• Daily streak reminder</p>
        </div>
    `;
    
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 15px 40px rgba(0,0,0,0.2);
        z-index: 1001;
        text-align: center;
        animation: fadeInScale 0.5s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

// Show profile
function showProfile() {
    // Switch to profile tab
    switchTab('profile');
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes bounceIn {
        0% { transform: translate(-50%, -50%) scale(0.3); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.05); }
        70% { transform: translate(-50%, -50%) scale(0.9); }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
    
    @keyframes fadeInScale {
        0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
        100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Add some demo data and interactions
function addDemoInteractions() {
    // Add hover effects to game cards
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click effects to mood options
    const moodOptions = document.querySelectorAll('.mood-option');
    moodOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 154, 158, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (rect.width / 2 - size / 2) + 'px';
            ripple.style.top = (rect.height / 2 - size / 2) + 'px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize demo interactions
document.addEventListener('DOMContentLoaded', function() {
    addDemoInteractions();
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Export functions for global access
window.switchTab = switchTab;
window.playGame = playGame;
window.showQuiz = showQuiz;
window.showPhysicalActivity = showPhysicalActivity;
window.showVideo = showVideo;
window.closeModal = closeModal;
window.selectAnswer = selectAnswer;
window.completeJump = completeJump;
window.selectMood = selectMood;
window.selectCareer = selectCareer;
window.switchCategory = switchCategory;
window.playVideo = playVideo;
window.showNotifications = showNotifications;
window.showProfile = showProfile;
window.showParentLogin = showParentLogin;
window.verifyParentPassword = verifyParentPassword;
window.switchToParent = switchToParent;
window.switchToChild = switchToChild;
