# KINETIC - Precision Workout Tracker

KINETIC is a premium, minimalist, single-page workout tracking web application designed to help lifters analyze set performance, track recovery compliance, balance muscle fatigue, and visualize strength progress.

The app uses a dark-yellow-cream color palette, Outfit & JetBrains Mono typography, custom glassmorphism overlays, and smooth CSS animations.

---

## ⚡ Core Features & How the App Works

### 1. Precision Set Scoring (100-Point Scale)
Every set you log receives a score out of 100 points based on three parameters:

*   **Performance Growth ($S_{\text{perf}}$, max 40 points)**:
    Compares the current set's Estimated One-Rep Max (1RM) to your historical best set of that exercise:
    $$\text{1RM} = \text{weight} \times \left(1 + \frac{\text{reps}}{30}\right)$$
    
    Both current and past 1RM values are adjusted using **Ordering Normalization** to account for fatigue based on exercise order:
    $$F(O) = 1.0 - 0.05 \times (O - 1)$$
    (where $O$ is the 1-based position in the session, capped at a minimum of $0.70$).
    
    $$\text{1RM}_{\text{norm}} = \frac{\text{1RM}}{F(O)}$$
    
    This ensures that if you perform an exercise late in your workout, your score isn't penalized for expected fatigue compared to when you performed it first.

*   **Rest Time Compliance ($S_{\text{rest}}$, max 30 points)**:
    Scores how accurately you recover based on the recommended rest target ($T_{\text{rec}}$).
    *   If actual rest is within $\pm 10$ seconds of $T_{\text{rec}}$: **30 points** (Full score).
    *   Under-resting: Points decay linearly as rest decreases to prevent premature fatigue.
    *   Over-resting: Points decay linearly as rest increases to prevent muscle cooling.
    *   *Note: If no rest was required (such as the very first set of a session), this is auto-scored at 30 points.*

*   **Execution Tempo ($S_{\text{exec}}$, max 30 points)**:
    Measures the duration $T_{\text{exec}}$ from the moment you click "Stop Rest" until you click "Save Set". The expected tempo range is $[2.0 \times \text{reps}, 5.0 \times \text{reps}]$ seconds.
    *   Inside target range: **30 points** (Controlled repetitions).
    *   Too fast: Penalty for rushing, using momentum, or neglecting the eccentric phase.
    *   Too slow: Penalty for excessive delays in logging or resting mid-set.

### 2. Fatigue-Adjusted Rest Recommendations
The app recommends an efficient rest timer value for your next set using:
*   **Intensity Rep Ranges**: Base recovery values (180s for strength, 90-120s for hypertrophy, 60s for endurance).
*   **Order Shift Factor**: Recommends longer rest if an exercise has been moved to an earlier slot in your workout compared to last session, allowing you to maximize strength capacity.

### 3. Balanced Muscle Group Recommendations
Click the **Recommendations** button in the header to open a drawer containing:
*   **Category Rotation**: Recommends which major muscle group (Chest, Back, Legs) to train next.
*   **Subgroup Balancing**: If you train a category (e.g., Back), the engine looks at your previous Back workout (e.g. July 7th: lat pulldowns and rows) and highlights unworked subgroups (e.g., lower back `spine extensors`, traps `smith machine shrugs`, rear delts `rear delt flies`, and biceps `camber curl`) to distribute mechanical fatigue and prevent kinetic imbalance.
*   **Target Metrics**: Set, rep, and weight targets calculated at 90% of your historical PR.

### 4. Interactive Live Workspace & Analytics
*   **Rest Countdown Modal**: Circular countdown display with audio alert ticks.
*   **Active Workspace**: Quick drop-downs to search and append exercises, and live set tables displaying individual set component scores.
*   **Line Graphs**: Interactive line charts powered by Chart.js representing the daily average set score of any predefined exercise over time.

---

## 💾 How to Import Your Past Workout Logs

Your past workout history must be loaded into the browser's `localStorage` to generate the analytics graphs and muscle balancing suggestions. Follow these steps:

1.  Open the importer utility in your browser: [store.html](file:///c:/Users/Lenovo/.gemini/antigravity-ide/scratch/workout/store.html)
2.  Paste your workout history JSON array into the text box. The JSON must follow this structure:
    ```json
    [
      {
        "date": "2026-07-07",
        "muscleGroup": "Back",
        "exercises": [
          {
            "name": "lat pulldown",
            "sets": [
              { "steps": [ { "weight": 35, "reps": 12 } ] },
              { "steps": [ { "weight": 35, "reps": 12 } ] }
            ]
          }
        ]
      }
    ]
    ```
3.  Click **Import & Calculate Scores**. The importer will sort your workouts chronologically, merge workouts on the same day, handle drop-set steps, and compute historical performance scores using your previous sessions as comparison baselines.
4.  Once the success message displays, click **Open App** (or open [index.html](file:///c:/Users/Lenovo/.gemini/antigravity-ide/scratch/workout/index.html)) to begin tracking!

---

## 🛠️ Technical Stack & Data Privacy

*   **HTML5 & CSS3**: Native semantic layout with custom CSS properties.
*   **Vanilla JS**: Zero logic framework dependencies.
*   **Chart.js**: Client-side CDN mapping for line graphs.
*   **LocalStorage**: 100% client-side storage. No external servers are contacted, ensuring complete privacy of your personal workout data.
