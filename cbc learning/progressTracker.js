// Progress Tracking & Analytics System
// Stores user performance data and provides insights

class ProgressTracker {
    constructor() {
        this.storageKey = 'cbcLearningProgress';
        this.data = this.loadData();
    }

    loadData() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            return JSON.parse(stored);
        }
        return {
            quizHistory: [],
            subjectStats: {},
            topicStats: {},
            totalQuizzes: 0,
            totalQuestions: 0,
            totalCorrect: 0,
            streak: 0,
            lastQuizDate: null,
            achievements: [],
            level: 1,
            xp: 0,
            badges: []
        };
    }

    saveData() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    }

    // Record a completed quiz
    recordQuiz(quizData) {
        const {
            grade,
            subject,
            questionType,
            difficulty,
            score,
            totalQuestions,
            timeSpent,
            questions
        } = quizData;

        const quizRecord = {
            id: Date.now(),
            date: new Date().toISOString(),
            grade,
            subject,
            questionType,
            difficulty,
            score,
            totalQuestions,
            percentage: Math.round((score / totalQuestions) * 100),
            timeSpent,
            questionsData: questions.map(q => ({
                question: q.question.substring(0, 100),
                correct: q.userCorrect,
                topic: q.topic || 'General'
            }))
        };

        this.data.quizHistory.push(quizRecord);
        this.data.totalQuizzes++;
        this.data.totalQuestions += totalQuestions;
        this.data.totalCorrect += score;

        // Update subject stats
        if (!this.data.subjectStats[subject]) {
            this.data.subjectStats[subject] = {
                quizzes: 0,
                totalQuestions: 0,
                correct: 0,
                bestScore: 0,
                averageScore: 0
            };
        }
        const subjectStat = this.data.subjectStats[subject];
        subjectStat.quizzes++;
        subjectStat.totalQuestions += totalQuestions;
        subjectStat.correct += score;
        subjectStat.bestScore = Math.max(subjectStat.bestScore, quizRecord.percentage);
        subjectStat.averageScore = Math.round((subjectStat.correct / subjectStat.totalQuestions) * 100);

        // Update streak
        this.updateStreak();

        // Award XP and check for level up
        this.awardXP(score, totalQuestions, quizRecord.percentage);

        // Check for achievements
        this.checkAchievements(quizRecord);

        // Keep only last 100 quizzes to prevent storage bloat
        if (this.data.quizHistory.length > 100) {
            this.data.quizHistory = this.data.quizHistory.slice(-100);
        }

        this.saveData();
        return quizRecord;
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastQuiz = this.data.lastQuizDate ? new Date(this.data.lastQuizDate).toDateString() : null;

        if (lastQuiz === today) {
            // Already counted today
            return;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        if (lastQuiz === yesterdayStr) {
            // Continuing streak
            this.data.streak++;
        } else if (lastQuiz === null || lastQuiz !== today) {
            // New streak or broken streak
            this.data.streak = 1;
        }

        this.data.lastQuizDate = new Date().toISOString();
    }

    awardXP(score, total, percentage) {
        let xpGained = score * 10; // 10 XP per correct answer

        // Bonus XP for high performance
        if (percentage >= 90) xpGained += 50;
        else if (percentage >= 80) xpGained += 30;
        else if (percentage >= 70) xpGained += 20;

        // Streak bonus
        if (this.data.streak >= 7) xpGained += 100;
        else if (this.data.streak >= 3) xpGained += 50;

        this.data.xp += xpGained;

        // Check for level up
        const newLevel = Math.floor(this.data.xp / 1000) + 1;
        if (newLevel > this.data.level) {
            this.data.level = newLevel;
            this.unlockAchievement('level_up', `Reached Level ${newLevel}!`);
        }

        return xpGained;
    }

    checkAchievements(quizRecord) {
        const achievements = [];

        // First quiz
        if (this.data.totalQuizzes === 1) {
            achievements.push(this.unlockAchievement('first_quiz', 'First Steps', 'Completed your first quiz!'));
        }

        // Perfect score
        if (quizRecord.percentage === 100) {
            achievements.push(this.unlockAchievement('perfect_score', 'Perfect!', 'Scored 100% on a quiz!'));
        }

        // Milestone quizzes
        if (this.data.totalQuizzes === 10) {
            achievements.push(this.unlockAchievement('quiz_10', 'Dedicated Learner', 'Completed 10 quizzes!'));
        }
        if (this.data.totalQuizzes === 50) {
            achievements.push(this.unlockAchievement('quiz_50', 'Quiz Master', 'Completed 50 quizzes!'));
        }
        if (this.data.totalQuizzes === 100) {
            achievements.push(this.unlockAchievement('quiz_100', 'Century!', 'Completed 100 quizzes!'));
        }

        // Streak achievements
        if (this.data.streak === 3) {
            achievements.push(this.unlockAchievement('streak_3', 'On Fire!', '3-day streak!'));
        }
        if (this.data.streak === 7) {
            achievements.push(this.unlockAchievement('streak_7', 'Week Warrior', '7-day streak!'));
        }
        if (this.data.streak === 30) {
            achievements.push(this.unlockAchievement('streak_30', 'Unstoppable!', '30-day streak!'));
        }

        // Subject mastery
        Object.keys(this.data.subjectStats).forEach(subject => {
            const stat = this.data.subjectStats[subject];
            if (stat.averageScore >= 80 && stat.quizzes >= 5) {
                achievements.push(this.unlockAchievement(`master_${subject}`, `${subject} Expert`, `Mastered ${subject}!`));
            }
        });

        return achievements.filter(a => a !== null);
    }

    unlockAchievement(id, title, description) {
        if (!this.data.achievements.includes(id)) {
            this.data.achievements.push(id);
            const badge = { id, title, description, unlockedAt: new Date().toISOString() };
            this.data.badges.push(badge);
            return badge;
        }
        return null;
    }

    // Get statistics
    getOverallStats() {
        const accuracy = this.data.totalQuestions > 0 
            ? Math.round((this.data.totalCorrect / this.data.totalQuestions) * 100) 
            : 0;

        return {
            totalQuizzes: this.data.totalQuizzes,
            totalQuestions: this.data.totalQuestions,
            totalCorrect: this.data.totalCorrect,
            accuracy,
            streak: this.data.streak,
            level: this.data.level,
            xp: this.data.xp,
            xpToNextLevel: 1000 - (this.data.xp % 1000),
            badges: this.data.badges.length
        };
    }

    getSubjectStats() {
        return this.data.subjectStats;
    }

    getRecentQuizzes(limit = 10) {
        return this.data.quizHistory.slice(-limit).reverse();
    }

    getPerformanceTrend(days = 7) {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);

        const recentQuizzes = this.data.quizHistory.filter(q => 
            new Date(q.date) >= cutoff
        );

        const dailyData = {};
        recentQuizzes.forEach(quiz => {
            const day = new Date(quiz.date).toDateString();
            if (!dailyData[day]) {
                dailyData[day] = { total: 0, correct: 0, count: 0 };
            }
            dailyData[day].total += quiz.totalQuestions;
            dailyData[day].correct += quiz.score;
            dailyData[day].count++;
        });

        return Object.keys(dailyData).map(day => ({
            date: day,
            accuracy: Math.round((dailyData[day].correct / dailyData[day].total) * 100),
            quizzes: dailyData[day].count
        }));
    }

    getWeakTopics() {
        const topicPerformance = {};

        this.data.quizHistory.forEach(quiz => {
            quiz.questionsData.forEach(q => {
                const topic = q.topic || 'General';
                if (!topicPerformance[topic]) {
                    topicPerformance[topic] = { correct: 0, total: 0 };
                }
                topicPerformance[topic].total++;
                if (q.correct) topicPerformance[topic].correct++;
            });
        });

        const topics = Object.keys(topicPerformance).map(topic => ({
            topic,
            accuracy: Math.round((topicPerformance[topic].correct / topicPerformance[topic].total) * 100),
            total: topicPerformance[topic].total
        }));

        return topics.filter(t => t.total >= 3).sort((a, b) => a.accuracy - b.accuracy).slice(0, 5);
    }

    getBadges() {
        return this.data.badges;
    }

    resetProgress() {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            localStorage.removeItem(this.storageKey);
            this.data = this.loadData();
            return true;
        }
        return false;
    }

    exportData() {
        return JSON.stringify(this.data, null, 2);
    }

    importData(jsonData) {
        try {
            const imported = JSON.parse(jsonData);
            this.data = imported;
            this.saveData();
            return true;
        } catch (e) {
            console.error('Failed to import data:', e);
            return false;
        }
    }
}

// Create global instance
const progressTracker = new ProgressTracker();
