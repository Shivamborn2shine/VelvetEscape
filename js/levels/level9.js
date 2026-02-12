/* ============================================================
   LEVEL 9 — Advanced Memory Matrix (Letter: A)
   5x5 grid, 5 rounds, TWO-PHASE flash, shorter display
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level9 = {
    init(container, onComplete) {
        const SIZE = 5;
        let round = 1;
        const MAX_ROUNDS = 5;
        let pattern = [];
        let playerSelection = new Set();
        let isShowingPattern = false;
        let solved = false;

        container.innerHTML = `
            <div class="puzzle-panel">
                <div style="font-family:var(--font-mono);font-size:12px;color:#e040fb;margin-bottom:8px;">🧠 ADVANCED: Tiles flash in TWO groups — remember BOTH!</div>
                <div class="memory-status" id="adv-mem-status" style="color:#e040fb;">Round ${round}/${MAX_ROUNDS} — Watch!</div>
                <div class="memory-grid" id="adv-memory-grid" style="grid-template-columns:repeat(${SIZE},52px);"></div>
                <button class="btn-submit" id="adv-mem-check" style="display:none;background:linear-gradient(135deg,#e040fb,#9c27b0);">CHECK PATTERN</button>
            </div>
        `;

        const grid = document.getElementById('adv-memory-grid');

        function genPattern() {
            const count = round + 4;
            const cells = [];
            while (cells.length < count) {
                const idx = Math.floor(Math.random() * SIZE * SIZE);
                if (!cells.includes(idx)) cells.push(idx);
            }
            return cells;
        }

        function renderGrid() {
            grid.innerHTML = '';
            for (let i = 0; i < SIZE * SIZE; i++) {
                const cell = document.createElement('div');
                cell.className = 'memory-cell';
                cell.style.width = '52px'; cell.style.height = '52px';
                cell.style.borderColor = 'rgba(224,64,251,0.15)';
                cell.dataset.idx = i;
                if (!isShowingPattern) {
                    cell.classList.toggle('selected', playerSelection.has(i));
                    if (playerSelection.has(i)) { cell.style.borderColor = '#e040fb'; cell.style.background = 'rgba(224,64,251,0.3)'; }
                    cell.addEventListener('click', () => {
                        if (isShowingPattern || solved) return;
                        if (playerSelection.has(i)) playerSelection.delete(i);
                        else playerSelection.add(i);
                        renderGrid();
                        document.getElementById('adv-mem-check').style.display =
                            playerSelection.size === pattern.length ? 'inline-block' : 'none';
                    });
                }
                grid.appendChild(cell);
            }
        }

        function flashPattern() {
            isShowingPattern = true;
            const status = document.getElementById('adv-mem-status');
            status.textContent = `Round ${round}/${MAX_ROUNDS} — Watch Group 1...`;
            status.style.color = '#e040fb';
            document.getElementById('adv-mem-check').style.display = 'none';
            renderGrid();
            const cells = grid.querySelectorAll('.memory-cell');
            const flashTime = Math.max(500, 1200 - round * 150);

            const mid = Math.ceil(pattern.length / 2);
            const group1 = pattern.slice(0, mid);
            const group2 = pattern.slice(mid);

            setTimeout(() => {
                group1.forEach(idx => { cells[idx].style.background = '#e040fb'; cells[idx].style.borderColor = '#e040fb'; cells[idx].style.boxShadow = '0 0 20px rgba(224,64,251,0.5)'; });
                setTimeout(() => {
                    group1.forEach(idx => { cells[idx].style.background = ''; cells[idx].style.borderColor = ''; cells[idx].style.boxShadow = ''; });
                    status.textContent = `Round ${round}/${MAX_ROUNDS} — Watch Group 2...`;
                    setTimeout(() => {
                        group2.forEach(idx => { cells[idx].style.background = '#e040fb'; cells[idx].style.borderColor = '#e040fb'; cells[idx].style.boxShadow = '0 0 20px rgba(224,64,251,0.5)'; });
                        setTimeout(() => {
                            group2.forEach(idx => { cells[idx].style.background = ''; cells[idx].style.borderColor = ''; cells[idx].style.boxShadow = ''; });
                            isShowingPattern = false;
                            playerSelection.clear();
                            status.textContent = `Round ${round}/${MAX_ROUNDS} — Select ALL ${pattern.length} tiles!`;
                            renderGrid();
                        }, flashTime);
                    }, 500);
                }, flashTime);
            }, 400);
        }

        function checkAnswer() {
            const cells = grid.querySelectorAll('.memory-cell');
            let correct = true;
            const patternSet = new Set(pattern);
            for (let i = 0; i < SIZE * SIZE; i++) {
                const isIn = patternSet.has(i), isSel = playerSelection.has(i);
                if (isIn && isSel) { cells[i].style.background = 'rgba(0,255,65,0.3)'; cells[i].style.borderColor = '#00ff41'; }
                else if (!isIn && isSel) { cells[i].style.background = 'rgba(255,50,50,0.3)'; cells[i].style.borderColor = '#ff3232'; correct = false; }
                else if (isIn && !isSel) { cells[i].style.background = '#e040fb'; correct = false; }
            }
            document.getElementById('adv-mem-check').style.display = 'none';

            if (correct) {
                if (round >= MAX_ROUNDS) {
                    document.getElementById('adv-mem-status').textContent = '✅ All 5 rounds complete!';
                    document.getElementById('adv-mem-status').style.color = '#00ff41';
                    solved = true;
                    setTimeout(() => onComplete('A'), 800);
                } else {
                    round++;
                    setTimeout(() => { pattern = genPattern(); flashPattern(); }, 1200);
                }
            } else {
                document.getElementById('adv-mem-status').textContent = '❌ Wrong! Try again...';
                document.getElementById('adv-mem-status').style.color = '#ff5050';
                setTimeout(() => { playerSelection.clear(); flashPattern(); }, 1500);
            }
        }

        document.getElementById('adv-mem-check').addEventListener('click', checkAnswer);
        pattern = genPattern();
        setTimeout(() => flashPattern(), 800);
    }
};
