/* ============================================================
   LEVEL 3 — Memory Matrix (Letter: L)
   Two-phase flash: tiles shown in two separate groups
   Player must select ALL tiles from both groups
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level3 = {
    init(container, onComplete) {
        const SIZE = 4;
        let round = 1;
        const MAX_ROUNDS = 3;
        let pattern = [];
        let playerSelection = new Set();
        let isShowingPattern = false;
        let solved = false;

        container.innerHTML = `
            <div class="puzzle-panel">
                <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-dim);margin-bottom:8px;">
                    ⚠️ Tiles flash in TWO groups — remember BOTH!
                </div>
                <div class="memory-status" id="mem-status">Round ${round}/${MAX_ROUNDS} — Watch carefully!</div>
                <div class="memory-grid" id="memory-grid" style="grid-template-columns: repeat(${SIZE}, 60px);"></div>
                <button class="btn-submit" id="mem-check" style="display:none;">CHECK PATTERN</button>
            </div>
        `;

        const grid = document.getElementById('memory-grid');

        function generatePattern() {
            const count = round + 3; // 4, 5, 6 cells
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
                cell.dataset.idx = i;
                if (!isShowingPattern) {
                    cell.classList.toggle('selected', playerSelection.has(i));
                    cell.addEventListener('click', () => {
                        if (isShowingPattern || solved) return;
                        if (playerSelection.has(i)) playerSelection.delete(i);
                        else playerSelection.add(i);
                        cell.classList.toggle('selected', playerSelection.has(i));
                        document.getElementById('mem-check').style.display =
                            playerSelection.size === pattern.length ? 'inline-block' : 'none';
                    });
                }
                grid.appendChild(cell);
            }
        }

        function flashPattern() {
            isShowingPattern = true;
            const status = document.getElementById('mem-status');
            status.textContent = `Round ${round}/${MAX_ROUNDS} — Watch Group 1...`;
            status.style.color = '';
            document.getElementById('mem-check').style.display = 'none';

            renderGrid();
            const cells = grid.querySelectorAll('.memory-cell');

            // Split pattern into two groups
            const mid = Math.ceil(pattern.length / 2);
            const group1 = pattern.slice(0, mid);
            const group2 = pattern.slice(mid);
            const flashTime = 900 + round * 100;

            // Flash group 1
            setTimeout(() => {
                group1.forEach(idx => cells[idx].classList.add('flash'));
                setTimeout(() => {
                    group1.forEach(idx => cells[idx].classList.remove('flash'));

                    // Pause between groups
                    status.textContent = `Round ${round}/${MAX_ROUNDS} — Watch Group 2...`;
                    setTimeout(() => {
                        // Flash group 2
                        group2.forEach(idx => cells[idx].classList.add('flash'));
                        setTimeout(() => {
                            group2.forEach(idx => cells[idx].classList.remove('flash'));
                            isShowingPattern = false;
                            playerSelection.clear();
                            status.textContent = `Round ${round}/${MAX_ROUNDS} — Select ALL ${pattern.length} tiles from both groups!`;
                            renderGrid();
                        }, flashTime);
                    }, 600);
                }, flashTime);
            }, 500);
        }

        function checkAnswer() {
            const cells = grid.querySelectorAll('.memory-cell');
            let correct = true;
            const patternSet = new Set(pattern);

            for (let i = 0; i < SIZE * SIZE; i++) {
                const isInPattern = patternSet.has(i);
                const isSelected = playerSelection.has(i);
                if (isInPattern && isSelected) cells[i].classList.add('correct');
                else if (!isInPattern && isSelected) { cells[i].classList.add('wrong'); correct = false; }
                else if (isInPattern && !isSelected) { cells[i].classList.add('flash'); correct = false; }
            }

            document.getElementById('mem-check').style.display = 'none';

            if (correct) {
                if (round >= MAX_ROUNDS) {
                    document.getElementById('mem-status').textContent = '✅ All rounds complete!';
                    document.getElementById('mem-status').style.color = '#00ff41';
                    solved = true;
                    setTimeout(() => onComplete('L'), 800);
                } else {
                    round++;
                    setTimeout(() => {
                        pattern = generatePattern();
                        flashPattern();
                    }, 1200);
                }
            } else {
                document.getElementById('mem-status').textContent = `❌ Wrong! Try again...`;
                document.getElementById('mem-status').style.color = '#ff5050';
                setTimeout(() => {
                    playerSelection.clear();
                    flashPattern();
                }, 1500);
            }
        }

        document.getElementById('mem-check').addEventListener('click', checkAnswer);

        // Start first round
        pattern = generatePattern();
        setTimeout(() => flashPattern(), 800);
    }
};
