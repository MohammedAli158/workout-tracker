// KINETIC - Core Application Logic

// 1. Predefined Exercises & Muscle Group Subcategories
const EXERCISES_DATABASE = [
    // Chest Category (Chest, Triceps, Shoulders)
    { name: 'rubber chest press', category: 'chest', subgroup: 'Horizontal Presses' },
    { name: 'smith machine flat press', category: 'chest', subgroup: 'Horizontal Presses' },
    { name: 'smith machine inclined press', category: 'chest', subgroup: 'Incline Presses' },
    { name: 'high to low cable', category: 'chest', subgroup: 'Chest Isolation' },
    { name: 'low to high cable', category: 'chest', subgroup: 'Chest Isolation' },
    { name: 'cable standing flies', category: 'chest', subgroup: 'Chest Isolation' },
    { name: 'butterfly', category: 'chest', subgroup: 'Chest Isolation' },
    { name: 'inclined barbell', category: 'chest', subgroup: 'Incline Presses' },
    { name: 'flat barbell', category: 'chest', subgroup: 'Horizontal Presses' },
    { name: 'inclined dumbell', category: 'chest', subgroup: 'Incline Presses' },
    { name: 'flat dumbell', category: 'chest', subgroup: 'Horizontal Presses' },
    { name: 'dips', category: 'chest', subgroup: 'Triceps' },
    { name: 'lateral dumbell raise', category: 'chest', subgroup: 'Shoulders' },
    { name: 'lateral front seated raises', category: 'chest', subgroup: 'Shoulders' },
    { name: 'upright cable rows', category: 'chest', subgroup: 'Shoulders' },
    { name: 'upright barbell rows', category: 'chest', subgroup: 'Shoulders' },
    { name: 'tricep pushdown straigt rod', category: 'chest', subgroup: 'Triceps' },
    { name: 'tricep pushdown rope', category: 'chest', subgroup: 'Triceps' },
    { name: 'shoulder press', category: 'chest', subgroup: 'Shoulders' },

    // Back Category (Back, Biceps, Traps, Rear Delts, Spine)
    { name: 'lat pulldown', category: 'back', subgroup: 'Vertical Pulls' },
    { name: 'seated rowing narrow grip', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'seated rowing wide grip', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'chest supported seated rowing-neutral', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'chest supported seated wide grip rowing', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'T bar chest supported', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'T bar landmine', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'barbell bentover', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'wide grip assisted chinpus', category: 'back', subgroup: 'Vertical Pulls' },
    { name: 'nuetral grip assisted chinups', category: 'back', subgroup: 'Vertical Pulls' },
    { name: 'lat pullovers', category: 'back', subgroup: 'Vertical Pulls' },
    { name: 'dumbell rowing', category: 'back', subgroup: 'Horizontal Rows' },
    { name: 'camber curl', category: 'back', subgroup: 'Biceps' },
    { name: 'preacher curl barbell', category: 'back', subgroup: 'Biceps' },
    { name: 'barbell curls straight rod', category: 'back', subgroup: 'Biceps' },
    { name: 'barbell curls ez bar', category: 'back', subgroup: 'Biceps' },
    { name: 'hammer curls', category: 'back', subgroup: 'Biceps' },
    { name: 'rear delt flies', category: 'back', subgroup: 'Rear Delts' },
    { name: 'smith machine shrugs', category: 'back', subgroup: 'Traps' },
    { name: 'dumbell shrugs', category: 'back', subgroup: 'Traps' },
    { name: 'spine extensors', category: 'back', subgroup: 'Lower Back' },

    // Legs Category (Remaining)
    { name: 'legpress', category: 'legs', subgroup: 'Compound' },
    { name: 'smith machine squats', category: 'legs', subgroup: 'Compound' },
    { name: 'quad extensions', category: 'legs', subgroup: 'Quads' },
    { name: 'lying leg curls', category: 'legs', subgroup: 'Hamstrings' },
    { name: 'standing calf presses', category: 'legs', subgroup: 'Calves' }
];

// App State Management
let workouts = [];
let activeWorkout = null;
let workoutIntervalId = null;
let currentChart = null;

// Timer and state variables
let restTimerId = null;
let restTimeElapsed = 0;
let restRecommended = 90;
let restStartTime = null;

let executionStartTime = null;
let executionIntervalId = null;
let currentExerciseForSet = null;

// DOM Elements
const navWorkout = document.getElementById('nav-workout');
const navHistory = document.getElementById('nav-history');
const sectionWorkout = document.getElementById('section-workout');
const sectionHistory = document.getElementById('section-history');

const btnStartWorkout = document.getElementById('btn-start-workout');
const btnStartWorkoutEmpty = document.getElementById('btn-start-workout-empty');
const btnFinishWorkout = document.getElementById('btn-finish-workout');
const btnCancelWorkout = document.getElementById('btn-cancel-workout');
const emptyState = document.getElementById('workout-empty-state');
const workoutWorkspace = document.getElementById('active-workout-workspace');

const selectAddExercise = document.getElementById('select-add-exercise');
const btnAddExerciseSubmit = document.getElementById('btn-add-exercise-submit');
const activeExercisesList = document.getElementById('active-exercises-list');

const workoutTimer = document.getElementById('workout-timer');
const workoutCategoryTag = document.getElementById('workout-category-tag');

const headerLastScore = document.getElementById('header-last-score');
const headerActiveCount = document.getElementById('header-active-count');

// Recommendation Drawer Elements
const btnRecommendationsToggle = document.getElementById('btn-recommendations-toggle');
const drawerRecommendations = document.getElementById('drawer-recommendations');
const btnCloseRecommendations = document.getElementById('btn-close-recommendations');
const recommendationsIntro = document.getElementById('recommendations-intro');
const recommendationsList = document.getElementById('recommendations-list');
const recDot = document.getElementById('rec-dot');

// Timer Modal Elements
const timerModal = document.getElementById('timer-modal');
const timerExerciseName = document.getElementById('timer-exercise-name');
const timerCountdown = document.getElementById('timer-countdown');
const timerProgressBar = document.getElementById('timer-progress-bar');
const timerTarget = document.getElementById('timer-target');
const timerInfoSubtext = document.getElementById('timer-info-subtext');
const btnStopRest = document.getElementById('btn-stop-rest');

// Execution Overlay Elements
const executionOverlay = document.getElementById('execution-overlay');
const execExerciseName = document.getElementById('exec-exercise-name');
const execTimer = document.getElementById('exec-timer');
const execWeight = document.getElementById('exec-weight');
const execReps = document.getElementById('exec-reps');
const execRestSummary = document.getElementById('exec-rest-summary');
const execHistorySummary = document.getElementById('exec-history-summary');
const btnCancelSet = document.getElementById('btn-cancel-set');
const btnSaveSet = document.getElementById('btn-save-set');

// Analytics Elements
const chartExerciseSelect = document.getElementById('chart-exercise-select');
const workoutHistoryList = document.getElementById('workout-history-list');

// Toast Element
const toastContainer = document.getElementById('toast-container');

// Sound synthesis via Web Audio API for timer completion
function playTimerSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, audioCtx.currentTime); // High pitch Beep
        
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
        console.log("Audio play failed or not supported:", e);
    }
}

// Show toast notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">⚡</span>
        <span class="toast-message">${message}</span>
    `;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// 2. LocalStorage Persistence
function loadData() {
    const storedWorkouts = localStorage.getItem('kinetic_workouts');
    if (storedWorkouts) {
        workouts = JSON.parse(storedWorkouts);
    } else {
        // Pre-populate mock history data
        workouts = [
            {
                id: 'workout_mock_1',
                date: '2026-07-03',
                startTime: Date.parse('2026-07-03T18:00:00'),
                endTime: Date.parse('2026-07-03T19:00:00'),
                category: 'chest',
                totalScore: 81.3,
                exercises: [
                    {
                        name: 'smith machine flat press',
                        category: 'chest',
                        subgroup: 'Horizontal Presses',
                        order: 1,
                        sets: [
                            { setNum: 1, weight: 60, reps: 10, restTimeBefore: 90, recommendedRest: 90, executionTime: 30, score: 82, scoresBreakdown: { perf: 32, rest: 25, exec: 25 } },
                            { setNum: 2, weight: 60, reps: 8, restTimeBefore: 100, recommendedRest: 100, executionTime: 24, score: 78, scoresBreakdown: { perf: 28, rest: 25, exec: 25 } }
                        ]
                    },
                    {
                        name: 'butterfly',
                        category: 'chest',
                        subgroup: 'Chest Isolation',
                        order: 2,
                        sets: [
                            { setNum: 1, weight: 45, reps: 12, restTimeBefore: 85, recommendedRest: 90, executionTime: 36, score: 84, scoresBreakdown: { perf: 30, rest: 28, exec: 26 } }
                        ]
                    }
                ]
            },
            {
                id: 'workout_mock_2',
                date: '2026-07-05',
                startTime: Date.parse('2026-07-05T18:00:00'),
                endTime: Date.parse('2026-07-05T19:15:00'),
                category: 'back',
                totalScore: 83.6,
                exercises: [
                    {
                        name: 'lat pulldown',
                        category: 'back',
                        subgroup: 'Vertical Pulls',
                        order: 1,
                        sets: [
                            { setNum: 1, weight: 55, reps: 10, restTimeBefore: 90, recommendedRest: 90, executionTime: 32, score: 85, scoresBreakdown: { perf: 30, rest: 25, exec: 30 } },
                            { setNum: 2, weight: 55, reps: 10, restTimeBefore: 95, recommendedRest: 95, executionTime: 35, score: 88, scoresBreakdown: { perf: 30, rest: 28, exec: 30 } }
                        ]
                    },
                    {
                        name: 'dumbell rowing',
                        category: 'back',
                        subgroup: 'Horizontal Rows',
                        order: 2,
                        sets: [
                            { setNum: 1, weight: 25, reps: 12, restTimeBefore: 80, recommendedRest: 80, executionTime: 40, score: 82, scoresBreakdown: { perf: 28, rest: 24, exec: 30 } },
                            { setNum: 2, weight: 25, reps: 10, restTimeBefore: 90, recommendedRest: 90, executionTime: 32, score: 85, scoresBreakdown: { perf: 28, rest: 27, exec: 30 } }
                        ]
                    },
                    {
                        name: 'barbell bentover',
                        category: 'back',
                        subgroup: 'Horizontal Rows',
                        order: 3,
                        sets: [
                            { setNum: 1, weight: 50, reps: 8, restTimeBefore: 120, recommendedRest: 120, executionTime: 28, score: 78, scoresBreakdown: { perf: 25, rest: 25, exec: 28 } }
                        ]
                    }
                ]
            }
        ];
        saveData();
    }

    const storedActive = localStorage.getItem('kinetic_active_workout');
    if (storedActive) {
        activeWorkout = JSON.parse(storedActive);
        resumeActiveWorkout();
    }
    
    updateHeaderStats();
    populateSelectMenus();
    renderHistory();
    updateChartData();
    evaluateRecommendationsNotification();
}

function saveData() {
    localStorage.setItem('kinetic_workouts', JSON.stringify(workouts));
    if (activeWorkout) {
        localStorage.setItem('kinetic_active_workout', JSON.stringify(activeWorkout));
    } else {
        localStorage.removeItem('kinetic_active_workout');
    }
    updateHeaderStats();
    evaluateRecommendationsNotification();
}

function updateHeaderStats() {
    if (workouts.length > 0) {
        const lastWorkout = workouts[workouts.length - 1];
        headerLastScore.textContent = lastWorkout.totalScore ? Math.round(lastWorkout.totalScore) : '0';
    } else {
        headerLastScore.textContent = '0';
    }

    if (activeWorkout) {
        headerActiveCount.textContent = activeWorkout.exercises.length;
    } else {
        headerActiveCount.textContent = '0';
    }
}

// 3. Tab Navigation
navWorkout.addEventListener('click', () => {
    navWorkout.classList.add('active');
    navHistory.classList.remove('active');
    sectionWorkout.classList.add('active');
    sectionHistory.classList.remove('active');
});

navHistory.addEventListener('click', () => {
    navHistory.classList.add('active');
    navWorkout.classList.remove('active');
    sectionHistory.classList.add('active');
    sectionWorkout.classList.remove('active');
    renderHistory();
    updateChartData();
});

// Populate dropdown lists of predefined exercises
function populateSelectMenus() {
    const chestGroup = document.getElementById('optgroup-chest');
    const backGroup = document.getElementById('optgroup-back');
    const legsGroup = document.getElementById('optgroup-legs');
    
    chestGroup.innerHTML = '';
    backGroup.innerHTML = '';
    legsGroup.innerHTML = '';
    
    chartExerciseSelect.innerHTML = '';

    // Sort alphabetically for clean UI
    const sortedDb = [...EXERCISES_DATABASE].sort((a, b) => a.name.localeCompare(b.name));

    sortedDb.forEach(ex => {
        // Workout builder dropdown select options
        const option = document.createElement('option');
        option.value = ex.name;
        option.textContent = ex.name;
        
        if (ex.category === 'chest') chestGroup.appendChild(option);
        else if (ex.category === 'back') backGroup.appendChild(option);
        else if (ex.category === 'legs') legsGroup.appendChild(option);

        // Chart display select options
        const chartOption = document.createElement('option');
        chartOption.value = ex.name;
        chartOption.textContent = ex.name.toUpperCase();
        chartExerciseSelect.appendChild(chartOption);
    });
}

// 4. Workout Session Management
btnStartWorkout.addEventListener('click', () => startNewWorkout());
btnStartWorkoutEmpty.addEventListener('click', () => startNewWorkout());

function startNewWorkout(category = null) {
    if (activeWorkout) {
        showToast("A workout is already running!", "warning");
        return;
    }

    activeWorkout = {
        id: 'workout_' + Date.now(),
        date: new Date().toISOString().split('T')[0],
        startTime: Date.now(),
        category: category, // will update dynamically as exercises are added
        exercises: [],
        totalScore: 0
    };

    saveData();
    resumeActiveWorkout();
    showToast("Workout session started!", "success");
}

function resumeActiveWorkout() {
    emptyState.classList.add('hidden');
    workoutWorkspace.classList.remove('hidden');
    btnStartWorkout.classList.add('hidden');
    btnFinishWorkout.classList.remove('hidden');
    btnCancelWorkout.classList.remove('hidden');

    if (activeWorkout.category) {
        workoutCategoryTag.textContent = activeWorkout.category.toUpperCase();
        workoutCategoryTag.classList.remove('hidden');
    } else {
        workoutCategoryTag.classList.add('hidden');
    }

    // Start UI running timer
    if (workoutIntervalId) clearInterval(workoutIntervalId);
    workoutIntervalId = setInterval(updateWorkoutDuration, 1000);
    updateWorkoutDuration();

    renderActiveWorkoutExercises();
}

function updateWorkoutDuration() {
    if (!activeWorkout) return;
    const diffMs = Date.now() - activeWorkout.startTime;
    const diffSecs = Math.floor(diffMs / 1000);
    const hrs = Math.floor(diffSecs / 3600).toString().padStart(2, '0');
    const mins = Math.floor((diffSecs % 3600) / 60).toString().padStart(2, '0');
    const secs = (diffSecs % 60).toString().padStart(2, '0');
    workoutTimer.textContent = `${hrs}:${mins}:${secs}`;
}

btnCancelWorkout.addEventListener('click', () => {
    if (confirm("Are you sure you want to discard this workout? All current progress will be lost.")) {
        discardActiveWorkout();
        showToast("Workout session discarded", "info");
    }
});

function discardActiveWorkout() {
    activeWorkout = null;
    if (workoutIntervalId) clearInterval(workoutIntervalId);
    workoutIntervalId = null;
    
    // Clear overlay intervals just in case
    if (restTimerId) clearInterval(restTimerId);
    if (executionIntervalId) clearInterval(executionIntervalId);
    
    timerModal.classList.remove('active');
    executionOverlay.classList.remove('active');
    
    emptyState.classList.remove('hidden');
    workoutWorkspace.classList.add('hidden');
    btnStartWorkout.classList.remove('hidden');
    btnFinishWorkout.classList.add('hidden');
    btnCancelWorkout.classList.add('hidden');
    workoutCategoryTag.classList.add('hidden');
    
    saveData();
}

btnFinishWorkout.addEventListener('click', () => {
    if (!activeWorkout || activeWorkout.exercises.length === 0) {
        showToast("Add and complete at least one exercise set before finishing!", "warning");
        return;
    }

    // Check if any set was logged
    let totalSets = 0;
    let sumScore = 0;
    
    activeWorkout.exercises.forEach(ex => {
        ex.sets.forEach(set => {
            totalSets++;
            sumScore += set.score;
        });
    });

    if (totalSets === 0) {
        showToast("You haven't logged any sets yet!", "warning");
        return;
    }

    activeWorkout.totalScore = sumScore / totalSets;
    activeWorkout.endTime = Date.now();

    workouts.push(activeWorkout);
    activeWorkout = null;
    
    if (workoutIntervalId) clearInterval(workoutIntervalId);
    workoutIntervalId = null;

    emptyState.classList.remove('hidden');
    workoutWorkspace.classList.add('hidden');
    btnStartWorkout.classList.remove('hidden');
    btnFinishWorkout.classList.add('hidden');
    btnCancelWorkout.classList.add('hidden');
    workoutCategoryTag.classList.add('hidden');

    saveData();
    showToast("Workout saved successfully! View it in Analytics.", "success");
    renderHistory();
    updateChartData();
});

// 5. Add Exercises to Workspace
btnAddExerciseSubmit.addEventListener('click', () => {
    const exerciseName = selectAddExercise.value;
    if (!exerciseName) {
        showToast("Please select an exercise from the list", "warning");
        return;
    }
    
    addExerciseToActiveWorkout(exerciseName);
    selectAddExercise.selectedIndex = 0; // reset
});

function addExerciseToActiveWorkout(exerciseName) {
    if (!activeWorkout) return;
    
    // Check if already in workout
    const exists = activeWorkout.exercises.find(e => e.name === exerciseName);
    if (exists) {
        showToast(`${exerciseName} is already added!`, "warning");
        return;
    }

    const exMeta = EXERCISES_DATABASE.find(e => e.name === exerciseName);
    const order = activeWorkout.exercises.length + 1;

    activeWorkout.exercises.push({
        name: exerciseName,
        category: exMeta.category,
        subgroup: exMeta.subgroup,
        order: order,
        sets: []
    });

    // Auto update session category based on primary focus
    updateActiveWorkoutCategory();
    saveData();
    renderActiveWorkoutExercises();
    
    showToast(`Added ${exerciseName}`, "success");
}

function updateActiveWorkoutCategory() {
    if (!activeWorkout || activeWorkout.exercises.length === 0) return;
    
    // Tally the categories
    const tallies = { chest: 0, back: 0, legs: 0 };
    activeWorkout.exercises.forEach(ex => {
        tallies[ex.category]++;
    });

    // Find category with highest frequency
    let primaryCat = 'chest';
    let maxTally = -1;
    for (const [cat, count] of Object.entries(tallies)) {
        if (count > maxTally) {
            maxTally = count;
            primaryCat = cat;
        }
    }

    activeWorkout.category = primaryCat;
    workoutCategoryTag.textContent = primaryCat.toUpperCase();
    workoutCategoryTag.classList.remove('hidden');
}

// 6. Rendering Workout Cards
function renderActiveWorkoutExercises() {
    activeExercisesList.innerHTML = '';
    if (!activeWorkout || activeWorkout.exercises.length === 0) {
        activeExercisesList.innerHTML = '<div class="no-exercises-card text-center">Add an exercise from the dropdown menu to get started.</div>';
        return;
    }

    activeWorkout.exercises.forEach((ex, exIdx) => {
        const card = document.createElement('div');
        card.className = 'exercise-card';
        card.id = `exercise-card-${exIdx}`;

        // Build header
        let orderString = `${ex.order}st`;
        if (ex.order === 2) orderString = '2nd';
        else if (ex.order === 3) orderString = '3rd';
        else if (ex.order > 3) orderString = `${ex.order}th`;

        // Check if first exercise
        const isFirstTag = ex.order === 1 ? '<span class="badge yellow">FIRST EXERCISE</span>' : '';

        // Get suggested rest values based on historical or default inputs
        let recRestSec = 90;
        let lastSessionRepWeightInfo = "First session for this exercise";
        
        const prevData = getPreviousExerciseData(ex.name);
        if (prevData && prevData.sets && prevData.sets.length > 0) {
            const bestSet = getBestSet(prevData.sets);
            lastSessionRepWeightInfo = `Last session: ${bestSet.weight} kg x ${bestSet.reps} reps (${prevData.orderString} exercise)`;
            recRestSec = calculateRecommendedRest(ex.name, bestSet.weight, bestSet.reps, ex.order);
        } else {
            recRestSec = calculateRecommendedRest(ex.name, 0, 10, ex.order);
        }

        let headerHTML = `
            <div class="exercise-header">
                <div class="exercise-header-title">
                    <span class="exercise-title">${ex.name}</span>
                    <div class="exercise-sub-details">
                        <span class="exercise-muscle-tag">${ex.subgroup}</span>
                        <span class="exercise-order-tag">${orderString} exercise</span>
                        ${isFirstTag}
                    </div>
                </div>
                <button class="btn-remove-exercise" onclick="removeExercise(${exIdx})">Remove</button>
            </div>
        `;

        // Sets Table
        let tableRowsHTML = '';
        ex.sets.forEach((set, setIdx) => {
            let scoreClass = 'poor';
            if (set.score >= 85) scoreClass = 'excellent';
            else if (set.score >= 70) scoreClass = 'good';
            else if (set.score >= 50) scoreClass = 'average';

            const restText = set.restTimeBefore ? `${set.restTimeBefore}s` : 'None';

            tableRowsHTML += `
                <tr class="set-row">
                    <td class="mono font-bold">Set ${set.setNum}</td>
                    <td class="mono">${set.weight} kg</td>
                    <td class="mono">${set.reps}</td>
                    <td class="mono">${restText}</td>
                    <td class="mono">${set.executionTime}s</td>
                    <td>
                        <span class="score-badge ${scoreClass} mono" title="Perf: ${Math.round(set.scoresBreakdown.perf)}, Rest: ${Math.round(set.scoresBreakdown.rest)}, Tempo: ${Math.round(set.scoresBreakdown.exec)}">${Math.round(set.score)}</span>
                    </td>
                    <td>
                        <button class="btn-delete-set" onclick="deleteSet(${exIdx}, ${setIdx})">×</button>
                    </td>
                </tr>
            `;
        });

        let tableHTML = `
            <div class="sets-table-container">
                <table class="sets-table">
                    <thead>
                        <tr>
                            <th>Set</th>
                            <th>Weight</th>
                            <th>Reps</th>
                            <th>Rest Used</th>
                            <th>Lifting Time</th>
                            <th>Set Score</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        ${ex.sets.length > 0 ? tableRowsHTML : `<tr><td colspan="7" class="text-center" style="color: var(--text-muted); font-size: 0.85rem; padding: 1.5rem 0;">No sets recorded. Perform a rest and log your first set.</td></tr>`}
                    </tbody>
                </table>
            </div>
        `;

        // Input Panel Footer
        // Determine default input values from past set if available
        let defaultWeight = '';
        let defaultReps = '';
        
        if (ex.sets.length > 0) {
            defaultWeight = ex.sets[ex.sets.length - 1].weight;
            defaultReps = ex.sets[ex.sets.length - 1].reps;
        } else if (prevData && prevData.sets && prevData.sets.length > 0) {
            const lastSet = prevData.sets[prevData.sets.length - 1];
            defaultWeight = lastSet.weight;
            defaultReps = lastSet.reps;
        }

        let inputHTML = `
            <div class="exercise-logging-input-row">
                <div class="input-container">
                    <label>Weight (kg):</label>
                    <input type="number" id="input-weight-${exIdx}" step="0.1" placeholder="--" value="${defaultWeight}" min="0">
                </div>
                <div class="input-container">
                    <label>Reps:</label>
                    <input type="number" id="input-reps-${exIdx}" placeholder="--" value="${defaultReps}" min="1">
                </div>
                <div class="rest-trigger-area">
                    <div class="rec-rest-hint">Rec. Rest: <span id="rec-rest-seconds-${exIdx}">${recRestSec}s</span></div>
                    <button class="btn-primary" onclick="triggerRestCountdown(${exIdx})">Start Rest Timer</button>
                </div>
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.5rem; letter-spacing: 0.02em;">
                ${lastSessionRepWeightInfo}
            </div>
        `;

        card.innerHTML = headerHTML + tableHTML + inputHTML;
        activeExercisesList.appendChild(card);
    }
    );
}

function removeExercise(idx) {
    if (confirm("Remove this exercise and all its sets?")) {
        activeWorkout.exercises.splice(idx, 1);
        
        // Re-evaluate exercise orders
        activeWorkout.exercises.forEach((ex, i) => {
            ex.order = i + 1;
        });

        updateActiveWorkoutCategory();
        saveData();
        renderActiveWorkoutExercises();
        showToast("Exercise removed", "info");
    }
}

// 7. Math & Scoring Algorithms
function getPreviousExerciseData(exerciseName) {
    // Traverse historical workouts backwards
    for (let i = workouts.length - 1; i >= 0; i--) {
        const w = workouts[i];
        const ex = w.exercises.find(e => e.name === exerciseName);
        if (ex && ex.sets && ex.sets.length > 0) {
            let orderString = `${ex.order}st`;
            if (ex.order === 2) orderString = '2nd';
            else if (ex.order === 3) orderString = '3rd';
            else if (ex.order > 3) orderString = `${ex.order}th`;

            return {
                sets: ex.sets,
                order: ex.order,
                orderString: orderString
            };
        }
    }
    return null;
}

function getBestSet(sets) {
    let best = sets[0];
    let max1RM = 0;
    
    sets.forEach(s => {
        const oneRM = s.weight * (1 + s.reps / 30);
        if (oneRM > max1RM) {
            max1RM = oneRM;
            best = s;
        }
    });
    return best;
}

// Rest Recommendation Algorithm
function calculateRecommendedRest(exerciseName, weight, reps, currentOrder) {
    // 1. Base rest duration
    let baseRest = 90;
    if (reps <= 5) {
        baseRest = 180;
    } else if (reps >= 6 && reps <= 12) {
        // Interpolate between 120s (for 6 reps) and 90s (for 12 reps)
        baseRest = 120 - 5 * (reps - 6);
    } else {
        baseRest = 60;
    }

    // 2. Fetch past exercise details for Fatigue Ordering Normalization
    const prevData = getPreviousExerciseData(exerciseName);
    let orderMultiplier = 1.0;
    
    if (prevData) {
        const prevOrder = prevData.order;
        // Shift formula: T_rec = T_base * (1 + 0.1 * (O_prev - O_curr))
        orderMultiplier = 1.0 + 0.1 * (prevOrder - currentOrder);
        // Clamp multiplier between 0.7 and 1.3
        orderMultiplier = Math.max(0.7, Math.min(1.3, orderMultiplier));
    }

    return Math.round(baseRest * orderMultiplier);
}

// Set scoring core logic
function scoreSet(exerciseName, weight, reps, restUsed, recommendedRest, executionTime, currentOrder) {
    // Part 1: Performance Growth Score (Max 40 points)
    let scorePerf = 30; // default for first session
    const prevData = getPreviousExerciseData(exerciseName);

    if (prevData) {
        const bestPrevSet = getBestSet(prevData.sets);
        
        // One Rep Max estimates
        const curr1RM = weight * (1 + reps / 30);
        const prev1RM = bestPrevSet.weight * (1 + bestPrevSet.reps / 30);

        // Ordering fatigue factors F(O) = 1.0 - 0.05 * (O - 1), capped at 0.70
        const currF = Math.max(0.70, 1.0 - 0.05 * (currentOrder - 1));
        const prevF = Math.max(0.70, 1.0 - 0.05 * (prevData.order - 1));

        // Normalized 1RM
        const curr1RM_norm = curr1RM / currF;
        const prev1RM_norm = prev1RM / prevF;

        const ratio = curr1RM_norm / prev1RM_norm;
        scorePerf = 25 * ratio;
        scorePerf = Math.min(40, scorePerf); // Cap at 40
    }

    // Part 2: Rest Time Compliance Score (Max 30 points)
    let scoreRest = 30;
    
    // If no rest was recorded (first exercise first set), auto-score full marks
    if (restUsed !== null && restUsed > 0 && recommendedRest > 0) {
        const lowerBound = recommendedRest - 10;
        const upperBound = recommendedRest + 10;

        if (restUsed >= lowerBound && restUsed <= upperBound) {
            scoreRest = 30;
        } else if (restUsed < lowerBound) {
            // Under-rest: linear decay
            scoreRest = 30 * (restUsed / recommendedRest);
        } else {
            // Over-rest: decay scaling down
            const deviation = restUsed - upperBound;
            scoreRest = 30 * Math.max(0, 1 - (deviation / recommendedRest));
        }
    }

    // Part 3: Execution Tempo Score (Max 30 points)
    let scoreExec = 30;
    const minTempo = 2.0; // 2s per rep minimum
    const maxTempo = 5.0; // 5s per rep maximum before penalty
    
    const minExpected = reps * minTempo;
    const maxExpected = reps * maxTempo;

    if (executionTime >= minExpected && executionTime <= maxExpected) {
        scoreExec = 30;
    } else if (executionTime < minExpected) {
        // Too fast (rushing)
        scoreExec = 30 * (executionTime / minExpected);
    } else {
        // Too slow (lag in logging or extreme pauses)
        const diff = executionTime - maxExpected;
        const scaleRange = reps * 10.0; // Graceful scale boundary
        scoreExec = 30 * Math.max(0, 1 - (diff / scaleRange));
    }

    const total = Math.round(scorePerf + scoreRest + scoreExec);
    
    return {
        total: Math.max(0, Math.min(100, total)),
        breakdown: {
            perf: scorePerf,
            rest: scoreRest,
            exec: scoreExec
        }
    };
}

// 8. Interactive Rest Timer & Set Execution Flow
function triggerRestCountdown(exIdx) {
    if (!activeWorkout) return;
    const ex = activeWorkout.exercises[exIdx];
    
    // Validate inputs first to calculate recommended rest
    const weightInput = document.getElementById(`input-weight-${exIdx}`).value;
    const repsInput = document.getElementById(`input-reps-${exIdx}`).value;
    
    const weight = parseFloat(weightInput) || 0;
    const reps = parseInt(repsInput) || 10;

    // Calculate dynamic rest recommendation
    restRecommended = calculateRecommendedRest(ex.name, weight, reps, ex.order);
    restTimeElapsed = 0;
    
    // Save temporary details of the set being prepped
    currentExerciseForSet = {
        exIdx: exIdx,
        weight: weight,
        reps: reps,
        recommendedRest: restRecommended
    };

    // UI Configuration
    timerExerciseName.textContent = ex.name;
    timerTarget.textContent = `${restRecommended}s`;
    timerCountdown.textContent = restRecommended;
    
    // Reset progress circle
    timerProgressBar.style.strokeDashoffset = 0;
    
    // Activate timer overlay
    timerModal.classList.add('active');
    restStartTime = Date.now();

    if (restTimerId) clearInterval(restTimerId);
    restTimerId = setInterval(updateRestTimer, 1000);
}

function updateRestTimer() {
    const elapsed = Math.floor((Date.now() - restStartTime) / 1000);
    restTimeElapsed = elapsed;
    
    const remaining = restRecommended - elapsed;
    
    if (remaining <= 0) {
        timerCountdown.textContent = "0";
        timerCountdown.style.color = "var(--accent-yellow)";
        timerStatusText = "REST COMPLETE";
        document.getElementById('timer-status-text').textContent = "REST COMPLETE";
        
        // Progress bar fully completed
        timerProgressBar.style.strokeDashoffset = 565.48;
        playTimerSound();
    } else {
        timerCountdown.textContent = remaining;
        timerCountdown.style.color = "var(--text-cream)";
        document.getElementById('timer-status-text').textContent = "RESTING";
        
        // Calculate stroke progress
        const strokeMax = 565.48;
        const progress = elapsed / restRecommended;
        const offset = strokeMax * Math.min(1, progress);
        timerProgressBar.style.strokeDashoffset = offset;
    }
}

btnStopRest.addEventListener('click', () => {
    // 1. Terminate rest timer
    if (restTimerId) clearInterval(restTimerId);
    restTimerId = null;
    timerModal.classList.remove('active');

    // 2. Open set execution interface and start invisible background timer
    startSetExecution();
});

function startSetExecution() {
    if (!currentExerciseForSet) return;
    
    const exIdx = currentExerciseForSet.exIdx;
    const ex = activeWorkout.exercises[exIdx];

    execExerciseName.textContent = ex.name;
    
    // Pre-populate input values in the overlay
    execWeight.value = currentExerciseForSet.weight || '';
    execReps.value = currentExerciseForSet.reps || '';

    // Load helper textual statistics
    const restScore = scoreSet(ex.name, currentExerciseForSet.weight, currentExerciseForSet.reps, restTimeElapsed, restRecommended, 30, ex.order).breakdown.rest;
    execRestSummary.textContent = `Rest time completed: ${restTimeElapsed}s / recommended ${restRecommended}s (Rest Score: ${Math.round(restScore)}/30)`;

    const prevData = getPreviousExerciseData(ex.name);
    if (prevData && prevData.sets && prevData.sets.length > 0) {
        const best = getBestSet(prevData.sets);
        execHistorySummary.textContent = `Previous session best set: ${best.weight} kg x ${best.reps} reps (Session position: ${prevData.orderString})`;
    } else {
        execHistorySummary.textContent = `No past records found for this exercise.`;
    }

    executionStartTime = Date.now();
    executionOverlay.classList.add('active');

    if (executionIntervalId) clearInterval(executionIntervalId);
    executionIntervalId = setInterval(updateExecutionTimer, 100);
}

function updateExecutionTimer() {
    const diff = (Date.now() - executionStartTime) / 1000;
    execTimer.textContent = `${diff.toFixed(1)}s`;
}

btnCancelSet.addEventListener('click', () => {
    if (confirm("Discard this set tracking?")) {
        cleanupExecutionTracking();
        showToast("Set recording canceled", "info");
    }
});

function cleanupExecutionTracking() {
    if (executionIntervalId) clearInterval(executionIntervalId);
    executionIntervalId = null;
    executionOverlay.classList.remove('active');
    currentExerciseForSet = null;
}

btnSaveSet.addEventListener('click', () => {
    if (!activeWorkout || !currentExerciseForSet) return;
    
    const weightVal = parseFloat(execWeight.value);
    const repsVal = parseInt(execReps.value);

    if (isNaN(weightVal) || weightVal < 0 || isNaN(repsVal) || repsVal <= 0) {
        showToast("Please enter valid weight and rep count", "warning");
        return;
    }

    const durationSec = Math.round((Date.now() - executionStartTime) / 1000);
    const exIdx = currentExerciseForSet.exIdx;
    const ex = activeWorkout.exercises[exIdx];
    
    // Evaluate scoring
    const result = scoreSet(
        ex.name,
        weightVal,
        repsVal,
        restTimeElapsed,
        restRecommended,
        durationSec,
        ex.order
    );

    // Save set record
    const setNum = ex.sets.length + 1;
    ex.sets.push({
        setNum: setNum,
        weight: weightVal,
        reps: repsVal,
        restTimeBefore: restTimeElapsed,
        recommendedRest: restRecommended,
        executionTime: durationSec,
        score: result.total,
        scoresBreakdown: result.breakdown
    });

    cleanupExecutionTracking();
    saveData();
    renderActiveWorkoutExercises();
    
    showToast(`Set ${setNum} logged! Score: ${result.total}/100`, "success");
});

// Helper delete set handler
window.deleteSet = function(exIdx, setIdx) {
    if (!activeWorkout) return;
    if (confirm("Delete this set record?")) {
        activeWorkout.exercises[exIdx].sets.splice(setIdx, 1);
        
        // Re-number subsequent sets
        activeWorkout.exercises[exIdx].sets.forEach((s, idx) => {
            s.setNum = idx + 1;
        });

        saveData();
        renderActiveWorkoutExercises();
        showToast("Set record deleted", "info");
    }
};

// 9. Balanced Muscle Recommendations Drawer
btnRecommendationsToggle.addEventListener('click', () => {
    openRecommendationsDrawer();
});

btnCloseRecommendations.addEventListener('click', () => {
    drawerRecommendations.classList.remove('active');
});

document.querySelector('.drawer-overlay').addEventListener('click', () => {
    drawerRecommendations.classList.remove('active');
});

let selectedRecommendationsCategory = null;

function openRecommendationsDrawer(category = null) {
    drawerRecommendations.classList.add('active');
    
    // Determine last workout category
    let lastCat = 'chest';
    let lastDate = 'None';
    let lastExNames = [];
    
    if (workouts.length > 0) {
        const lastWorkout = workouts[workouts.length - 1];
        lastCat = lastWorkout.category || 'chest';
        lastDate = lastWorkout.date;
        lastExNames = lastWorkout.exercises.map(e => e.name);
    }
    
    if (!category) {
        selectedRecommendationsCategory = lastCat;
    } else {
        selectedRecommendationsCategory = category;
    }

    // Render Drawer Header Tabs
    let introHTML = '';
    if (workouts.length === 0) {
        introHTML = `
            <p style="margin-bottom: 1rem; font-size: 0.9rem; color: var(--text-muted);">
                Welcome! Since you do not have any logged workouts yet, select a muscle group below to view our standard starting recommendations.
            </p>
        `;
    } else {
        introHTML = `
            <p style="margin-bottom: 1rem; font-size: 0.9rem; color: var(--text-muted);">
                Last session on <strong>${lastDate}</strong> was a <strong>${lastCat.toUpperCase()}</strong> workout.
                Select a category below to check our muscle-balancing recommendations for today.
            </p>
        `;
    }

    // Button Group Tabs for Category selection inside drawer
    const tabsHTML = `
        <div class="drawer-tabs" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.5rem; margin-bottom: 1.25rem;">
            <button class="nav-btn ${selectedRecommendationsCategory === 'chest' ? 'active' : ''}" style="justify-content: center; padding: 0.6rem 0.5rem; font-size: 0.8rem;" onclick="setRecommendationsCategory('chest')">
                CHEST ${lastCat === 'chest' ? '🔥' : ''}
            </button>
            <button class="nav-btn ${selectedRecommendationsCategory === 'back' ? 'active' : ''}" style="justify-content: center; padding: 0.6rem 0.5rem; font-size: 0.8rem;" onclick="setRecommendationsCategory('back')">
                BACK ${lastCat === 'back' ? '🔥' : ''}
            </button>
            <button class="nav-btn ${selectedRecommendationsCategory === 'legs' ? 'active' : ''}" style="justify-content: center; padding: 0.6rem 0.5rem; font-size: 0.8rem;" onclick="setRecommendationsCategory('legs')">
                LEGS ${lastCat === 'legs' ? '🔥' : ''}
            </button>
        </div>
        <div style="font-size: 0.75rem; color: var(--accent-yellow); margin-bottom: 1rem; font-weight: 600; text-align: center;">
            ${lastCat === selectedRecommendationsCategory ? '★ CURRENT FOCUS: Balancing load from last session' : 'ROTATION MODE: Starting fresh profile'}
        </div>
    `;

    recommendationsIntro.innerHTML = introHTML + tabsHTML;
    recommendationsList.innerHTML = '';

    // Find the last session of this specific selected category in history to perform balance calculations
    let lastSessionOfThisCategory = null;
    for (let i = workouts.length - 1; i >= 0; i--) {
        if (workouts[i].category === selectedRecommendationsCategory) {
            lastSessionOfThisCategory = workouts[i];
            break;
        }
    }

    // Determine worked subgroups in that last session
    const workedSubgroups = new Set();
    if (lastSessionOfThisCategory) {
        lastSessionOfThisCategory.exercises.forEach(ex => {
            const meta = EXERCISES_DATABASE.find(db => db.name === ex.name);
            if (meta) workedSubgroups.add(meta.subgroup);
        });
    }

    // Filter DB exercises by this category
    const dbExercises = EXERCISES_DATABASE.filter(ex => ex.category === selectedRecommendationsCategory);
    
    // Group all category exercises by subgroup
    const subgroupMap = {};
    dbExercises.forEach(ex => {
        if (!subgroupMap[ex.subgroup]) subgroupMap[ex.subgroup] = [];
        subgroupMap[ex.subgroup].push(ex);
    });

    // Recommendations Selection Logic
    const recommendations = [];
    const unworkedSubgroupsList = [];
    const workedSubgroupsList = [];

    for (const subgroup of Object.keys(subgroupMap)) {
        if (workedSubgroups.has(subgroup)) {
            workedSubgroupsList.push(subgroup);
        } else {
            unworkedSubgroupsList.push(subgroup);
        }
    }

    // We select 1 exercise from each unworked subgroup first to guarantee balanced load spread
    unworkedSubgroupsList.forEach(subgroup => {
        const exList = subgroupMap[subgroup];
        let selectedEx = exList[0];
        let bestEx = null;
        let maxWeight = 0;
        
        exList.forEach(ex => {
            const hist = getPreviousExerciseData(ex.name);
            if (hist && hist.sets.length > 0) {
                const bestSet = getBestSet(hist.sets);
                if (bestSet.weight >= maxWeight) {
                    maxWeight = bestSet.weight;
                    bestEx = ex;
                }
            }
        });

        if (bestEx) selectedEx = bestEx;
        else selectedEx = exList[Math.floor(Math.random() * exList.length)];
        
        recommendations.push(selectedEx);
    });

    // If we don't have enough recommendations, we fill in from worked subgroups with unperformed exercises
    if (recommendations.length < 3) {
        workedSubgroupsList.forEach(subgroup => {
            if (recommendations.length >= 4) return;
            const exList = subgroupMap[subgroup];
            
            let selectedEx = null;
            if (lastSessionOfThisCategory) {
                const lastExNamesInSession = lastSessionOfThisCategory.exercises.map(e => e.name);
                const candidates = exList.filter(ex => !lastExNamesInSession.includes(ex.name));
                if (candidates.length > 0) {
                    selectedEx = candidates[0];
                }
            }
            
            if (!selectedEx) {
                selectedEx = exList[0];
            }
            
            if (!recommendations.find(r => r.name === selectedEx.name)) {
                recommendations.push(selectedEx);
            }
        });
    }

    // Render cards
    if (recommendations.length === 0) {
        recommendationsList.innerHTML = '<div class="text-center" style="padding: 2rem 0; color: var(--text-muted);">No recommendations available for this muscle group.</div>';
        return;
    }

    recommendations.slice(0, 4).forEach(ex => {
        const card = document.createElement('div');
        card.className = 'rec-card';

        const prev = getPreviousExerciseData(ex.name);
        let detailsHTML = '';
        
        if (prev && prev.sets && prev.sets.length > 0) {
            const best = getBestSet(prev.sets);
            const recommendWeight = Math.round(best.weight * 0.9 * 10) / 10;
            detailsHTML = `Suggested: <strong>3 sets x ${best.reps} reps @ ${recommendWeight} kg</strong> (90% of PR)`;
        } else {
            detailsHTML = `Suggested: <strong>3 sets x 10 reps</strong> (starting weight)`;
        }

        const isBalancing = !workedSubgroups.has(ex.subgroup) && lastSessionOfThisCategory ? '<span class="badge yellow" style="font-size: 0.6rem; padding: 0.1rem 0.3rem; margin-left: 0.5rem;">BALANCING</span>' : '';

        card.innerHTML = `
            <div class="rec-card-header">
                <div>
                    <span class="rec-card-title">${ex.name}</span>
                    <div class="rec-card-subgroup" style="display: flex; align-items: center; margin-top: 0.15rem;">
                        ${ex.subgroup} ${isBalancing}
                    </div>
                </div>
            </div>
            <div class="rec-card-details">${detailsHTML}</div>
            <button class="btn-primary btn-add-rec" onclick="addRecommendedExercise('${ex.name}')">Add to Session</button>
        `;
        recommendationsList.appendChild(card);
    });
}

window.setRecommendationsCategory = function(cat) {
    openRecommendationsDrawer(cat);
};

window.addRecommendedExercise = function(exerciseName) {
    if (!activeWorkout) {
        // Start workout for the category of the recommended exercise
        const exMeta = EXERCISES_DATABASE.find(e => e.name === exerciseName);
        startNewWorkout(exMeta.category);
    }
    
    addExerciseToActiveWorkout(exerciseName);
    drawerRecommendations.classList.remove('active');
};

function evaluateRecommendationsNotification() {
    // Pulse recommendation dot if user hasn't exercised today and has history
    if (workouts.length > 0) {
        const lastWorkout = workouts[workouts.length - 1];
        const todayStr = new Date().toISOString().split('T')[0];
        
        if (lastWorkout.date !== todayStr && !activeWorkout) {
            recDot.style.display = 'block';
            return;
        }
    }
    recDot.style.display = 'none';
}

// 10. History, Aggregation & Charting
function renderHistory() {
    workoutHistoryList.innerHTML = '';
    if (workouts.length === 0) {
        workoutHistoryList.innerHTML = '<div class="text-center" style="color: var(--text-muted); padding: 3rem 0;">No workout history found yet.</div>';
        return;
    }

    // Sort descending by date
    const sortedHistory = [...workouts].sort((a, b) => b.startTime - a.startTime);

    sortedHistory.forEach(w => {
        const item = document.createElement('div');
        item.className = 'history-item';
        
        const count = w.exercises.length;
        const scoreStr = w.totalScore ? Math.round(w.totalScore) : '0';

        item.innerHTML = `
            <div class="history-info">
                <span class="history-date">${w.date}</span>
                <span class="history-details">${w.category.toUpperCase()} session - ${count} exercise(s)</span>
            </div>
            <div class="history-score-capsule">
                <span class="history-score-label">Avg Score</span>
                <span class="history-score-value font-bold mono">${scoreStr}</span>
            </div>
        `;
        workoutHistoryList.appendChild(item);
    });
}

chartExerciseSelect.addEventListener('change', () => {
    updateChartData();
});

function updateChartData() {
    const selectedEx = chartExerciseSelect.value;
    if (!selectedEx) return;

    // Collect and aggregate exercise scores by day
    // Map of date (YYYY-MM-DD) -> array of scores
    const dayScores = {};

    workouts.forEach(w => {
        const ex = w.exercises.find(e => e.name === selectedEx);
        if (ex && ex.sets && ex.sets.length > 0) {
            if (!dayScores[w.date]) {
                dayScores[w.date] = [];
            }
            ex.sets.forEach(s => {
                dayScores[w.date].push(s.score);
            });
        }
    });

    const labels = [];
    const dataPoints = [];

    // Sort dates chronologically
    const sortedDates = Object.keys(dayScores).sort((a, b) => new Date(a) - new Date(b));

    sortedDates.forEach(date => {
        // Human readable date (e.g. 5 Jul)
        const dateObj = new Date(date);
        const day = dateObj.getDate();
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const month = monthNames[dateObj.getMonth()];
        labels.push(`${day} ${month}`);

        // Average score
        const scores = dayScores[date];
        const avg = scores.reduce((sum, val) => sum + val, 0) / scores.length;
        dataPoints.push(Math.round(avg));
    });

    renderChart(labels, dataPoints, selectedEx.toUpperCase());
}

function renderChart(labels, data, exerciseLabel) {
    const ctx = document.getElementById('exerciseChart').getContext('2d');
    
    if (currentChart) {
        currentChart.destroy();
    }

    if (labels.length === 0) {
        // Render a chart with message
        currentChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['No Data'],
                datasets: [{
                    label: exerciseLabel,
                    data: [0],
                    borderColor: 'rgba(250, 204, 21, 0.2)',
                    backgroundColor: 'rgba(250, 204, 21, 0.05)',
                    borderWidth: 2,
                    pointBackgroundColor: '#facc15'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    title: {
                        display: true,
                        text: `NO HISTORY RECORDED FOR ${exerciseLabel}`,
                        color: '#a1a1aa',
                        font: { family: 'Outfit', size: 14 }
                    }
                },
                scales: {
                    y: { min: 0, max: 100, grid: { color: 'rgba(250, 247, 240, 0.03)' }, ticks: { color: '#a1a1aa' } },
                    x: { grid: { color: 'rgba(250, 247, 240, 0.03)' }, ticks: { color: '#a1a1aa' } }
                }
            }
        });
        return;
    }

    currentChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Averaged Daily Score',
                data: data,
                borderColor: '#facc15',
                backgroundColor: 'rgba(250, 204, 21, 0.08)',
                borderWidth: 3,
                fill: true,
                tension: 0.3,
                pointBackgroundColor: '#facc15',
                pointBorderColor: '#09090b',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        color: '#faf7f0',
                        font: { family: 'Outfit', size: 12 }
                    }
                },
                tooltip: {
                    backgroundColor: '#18181b',
                    titleColor: '#faf7f0',
                    bodyColor: '#facc15',
                    borderColor: 'rgba(250, 247, 240, 0.1)',
                    borderWidth: 1,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `Avg Score: ${context.parsed.y}/100`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    min: 0,
                    max: 100,
                    grid: {
                        color: 'rgba(250, 247, 240, 0.04)'
                    },
                    ticks: {
                        color: '#a1a1aa',
                        font: { family: 'JetBrains Mono' }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(250, 247, 240, 0.04)'
                    },
                    ticks: {
                        color: '#a1a1aa',
                        font: { family: 'Outfit' }
                    }
                }
            }
        }
    });
}

// 11. Initializer Boot Hook
window.addEventListener('DOMContentLoaded', () => {
    loadData();
});
