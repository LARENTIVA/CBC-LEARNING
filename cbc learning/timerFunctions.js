// Timer Functions for Quizzes

function toggleTimerInput() {
    const timerEnabled = document.getElementById('timer-enabled').checked;
    const timerInputGroup = document.getElementById('timer-input-group');
    timerInputGroup.style.display = timerEnabled ? 'block' : 'none';
}

function startTimer(minutes) {
    timeRemaining = minutes * 60; // Convert to seconds
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            alert('Time is up! Quiz will be submitted automatically.');
            showResults();
        }
        
        // Warning at 1 minute remaining
        if (timeRemaining === 60) {
            alert('⏰ Only 1 minute remaining!');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerDisplay = document.getElementById('timer-display');
    if (!timerDisplay) return;
    
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    timerDisplay.textContent = `⏱️ Time: ${timeString}`;
    
    // Change color when time is running out
    if (timeRemaining <= 60) {
        timerDisplay.style.color = 'red';
        timerDisplay.style.fontWeight = 'bold';
    } else if (timeRemaining <= 300) {
        timerDisplay.style.color = 'orange';
    }
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}
