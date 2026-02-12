/* ============================================================
   MAIN — Game engine, state, registration, timer, Firebase
   ============================================================ */
(function () {
    const LETTERS = ['V', 'E', 'L', 'V', 'E', 'T', 'C', 'O', 'A', 'T'];
    const LEVEL_COLORS = ['#00ff41', '#00bfff', '#c77dff', '#ffb703', '#2ec4b6', '#ffd60a', '#ff6b6b', '#ff69b4', '#e040fb', '#00e5ff'];

    const state = {
        screen: 'title',
        character: null,
        letters: Array(10).fill(null),
        currentLevel: 0,
        playerName: '',
        studentId: '',
        timerStart: null,
        timerInterval: null,
        elapsedSeconds: 0
    };

    /* ---------- Timer ---------- */
    function startTimer() {
        state.timerStart = Date.now();
        state.timerInterval = setInterval(() => {
            state.elapsedSeconds = Math.floor((Date.now() - state.timerStart) / 1000);
            const m = Math.floor(state.elapsedSeconds / 60);
            const s = state.elapsedSeconds % 60;
            const el = document.getElementById('hud-timer');
            if (el) el.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
        }, 1000);
    }

    function stopTimer() {
        clearInterval(state.timerInterval);
        state.elapsedSeconds = Math.floor((Date.now() - state.timerStart) / 1000);
    }

    /* ---------- Screen transitions ---------- */
    function goToScreen(screenId) {
        const current = document.querySelector('.screen.active');
        const next = document.getElementById(screenId);
        if (!next || current === next) return;

        current.classList.add('leaving');
        current.classList.remove('active');
        next.classList.add('active');

        setTimeout(() => {
            current.classList.remove('leaving');
        }, 700);
    }

    /* ---------- Level management ---------- */
    function startLevel(num) {
        state.currentLevel = num;
        GameUI.setLevel(num);
        goToScreen('screen-level-' + num);

        const levels = window.GameLevels || {};
        const lvl = levels['level' + num];
        if (lvl) {
            const container = document.getElementById('level-' + num + '-content');
            container.innerHTML = '';
            lvl.init(container, function (letter) {
                onLevelComplete(num, letter);
            });
        }
    }

    async function onLevelComplete(num, letter) {
        state.letters[num - 1] = letter;
        const color = LEVEL_COLORS[num - 1];

        GameUI.showNotification(
            'Level ' + num + ' Complete!',
            'Letter "' + letter + '" collected',
            '✅',
            2000
        );

        await GameUI.showLetterReveal(letter, color);
        GameUI.addLetter(num - 1, letter);

        if (num < 10) {
            setTimeout(() => startLevel(num + 1), 600);
        } else {
            setTimeout(() => {
                GameUI.hideHUD();
                goToScreen('screen-victory');
                GameUI.showVictorySubmit(state.letters, async function (answer) {
                    stopTimer();
                    if (answer.trim().toUpperCase() === 'VELVET COAT') {
                        // Save to Firebase
                        await GameFirebase.saveResult(
                            state.playerName,
                            state.studentId,
                            state.character ? state.character.name : 'Unknown',
                            state.elapsedSeconds
                        );
                        // Show success + leaderboard
                        const leaderboard = await GameFirebase.getLeaderboard(20);
                        GameUI.showVictorySuccess(state.elapsedSeconds, leaderboard, state.playerName);
                    } else {
                        // Wrong answer — let them retry (timer keeps original stop time)
                        document.getElementById('victory-feedback').textContent = '❌ Incorrect! Look at your letters again...';
                        document.getElementById('victory-feedback').style.color = '#ff5050';
                        // Restart timer since answer was wrong
                        startTimer();
                    }
                });
            }, 600);
        }
    }

    /* ---------- Init ---------- */
    document.addEventListener('DOMContentLoaded', function () {
        GameUI.init();
        GameFirebase.init();

        // Title → Registration
        document.getElementById('btn-start').addEventListener('click', function () {
            goToScreen('screen-register');
        });

        // Registration → Character Select
        document.getElementById('btn-register').addEventListener('click', function () {
            const name = document.getElementById('player-name').value.trim();
            const sid = document.getElementById('student-id').value.trim();
            const errEl = document.getElementById('register-error');

            if (!name || !sid) {
                errEl.textContent = '⚠️ Please fill in both fields';
                errEl.style.display = 'block';
                return;
            }
            errEl.style.display = 'none';
            state.playerName = name;
            state.studentId = sid;

            goToScreen('screen-select');
            GameCharacters.renderGrid('character-grid', function (char) {
                state.character = char;
                document.getElementById('btn-play').disabled = false;
            });
        });

        // Character Select → Level 1 + Start Timer
        document.getElementById('btn-play').addEventListener('click', function () {
            if (!state.character) return;
            GameUI.showHUD(state.character);
            startTimer();
            GameUI.showNotification('Good luck, ' + state.playerName + '!', 'Solve the puzzles to escape', '🚀', 3000);
            startLevel(1);
        });
    });
})();
