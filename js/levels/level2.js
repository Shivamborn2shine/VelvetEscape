/* ============================================================
   LEVEL 2 — Circuit Board Maze (Letter: E)
   6x6 pipe rotation puzzle with distractor waste pieces
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level2 = {
    init(container, onComplete) {
        const PIECES = { straight: [0, 2], corner: [1, 2], tee: [0, 1, 2], cross: [0, 1, 2, 3], empty: [] };

        // 6x6 grid: 'path' marks the real solution, 'waste' marks distractor pieces
        // Path: snake right across row 0, down col 5, left across row 2, down col 0, right across row 4, down col 5 to [5,5]
        const layout = [
            [{ t: 'corner', sr: 0, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'corner', sr: 1, p: 1 }],
            [{ t: 'corner', sr: 3, p: 0 }, { t: 'straight', sr: 1, p: 0 }, { t: 'corner', sr: 1, p: 0 }, { t: 'empty', sr: 0, p: 0 }, { t: 'straight', sr: 0, p: 0 }, { t: 'straight', sr: 0, p: 1 }],
            [{ t: 'corner', sr: 0, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'tee', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'corner', sr: 2, p: 1 }],
            [{ t: 'straight', sr: 0, p: 1 }, { t: 'empty', sr: 0, p: 0 }, { t: 'corner', sr: 0, p: 0 }, { t: 'straight', sr: 1, p: 0 }, { t: 'corner', sr: 1, p: 0 }, { t: 'empty', sr: 0, p: 0 }],
            [{ t: 'corner', sr: 3, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'straight', sr: 1, p: 1 }, { t: 'corner', sr: 1, p: 1 }],
            [{ t: 'empty', sr: 0, p: 0 }, { t: 'straight', sr: 0, p: 0 }, { t: 'empty', sr: 0, p: 0 }, { t: 'corner', sr: 3, p: 0 }, { t: 'straight', sr: 1, p: 0 }, { t: 'corner', sr: 2, p: 1 }]
        ];

        const ROWS = 6, COLS = 6;
        let rotations = layout.map(row => row.map(cell => {
            if (cell.t === 'empty') return 0;
            return (cell.sr + Math.floor(Math.random() * 3) + 1) % 4;
        }));

        container.innerHTML = `
            <div class="puzzle-panel">
                <div class="circuit-label">⚡ Power: top-left → 💡 Output: bottom-right</div>
                <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-dim);margin-bottom:12px;">⚠️ Beware: some tiles are decoys and don't belong to the path!</div>
                <div class="circuit-grid" id="circuit-grid" style="grid-template-columns: repeat(${COLS}, 56px);"></div>
                <div class="circuit-label" id="circuit-status">Rotate tiles to connect the circuit</div>
            </div>
        `;

        const grid = document.getElementById('circuit-grid');

        function getConns(type, rot) {
            return (PIECES[type] || []).map(d => (d + rot) % 4);
        }

        function renderPipe(type, rot) {
            const conns = getConns(type, 0);
            if (!conns.length) return '';
            const ends = { 0: [28, 4], 1: [52, 28], 2: [28, 52], 3: [4, 28] };
            let lines = '';
            const color = 'var(--l2)';
            conns.forEach(d => {
                const [ex, ey] = ends[d];
                lines += `<line class="pipe-line" x1="28" y1="28" x2="${ex}" y2="${ey}" style="stroke:${color};"/>`;
            });
            lines += `<circle cx="28" cy="28" r="3.5" fill="${color}" class="pipe-line"/>`;
            return `<svg class="pipe-svg" viewBox="0 0 56 56" style="transform:rotate(${rot * 90}deg)">${lines}</svg>`;
        }

        function areConn(r1, c1, r2, c2) {
            if (r2 < 0 || r2 >= ROWS || c2 < 0 || c2 >= COLS) return false;
            let df, dt;
            if (r2 === r1 - 1) { df = 0; dt = 2; } else if (c2 === c1 + 1) { df = 1; dt = 3; }
            else if (r2 === r1 + 1) { df = 2; dt = 0; } else if (c2 === c1 - 1) { df = 3; dt = 1; }
            else return false;
            return getConns(layout[r1][c1].t, rotations[r1][c1]).includes(df) &&
                getConns(layout[r2][c2].t, rotations[r2][c2]).includes(dt);
        }

        function bfs() {
            const vis = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
            const q = [[0, 0]]; vis[0][0] = true;
            const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
            while (q.length) {
                const [r, c] = q.shift();
                for (const [dr, dc] of dirs) {
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !vis[nr][nc] && areConn(r, c, nr, nc)) {
                        vis[nr][nc] = true; q.push([nr, nc]);
                    }
                }
            }
            return vis;
        }

        let solved = false;
        function render() {
            grid.innerHTML = '';
            const vis = bfs();
            for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
                const cell = document.createElement('div');
                cell.className = 'circuit-cell';
                cell.style.width = '56px'; cell.style.height = '56px';
                const isWaste = !layout[r][c].p && layout[r][c].t !== 'empty';
                if (r === 0 && c === 0) cell.classList.add('start');
                if (r === ROWS - 1 && c === COLS - 1) cell.classList.add('end');
                if (vis[r][c]) cell.classList.add('connected');
                cell.innerHTML = renderPipe(layout[r][c].t, rotations[r][c]);
                if (vis[r][c]) cell.querySelectorAll('.pipe-line').forEach(l => l.classList.add('powered'));
                if (layout[r][c].t !== 'empty') {
                    cell.addEventListener('click', () => {
                        if (solved) return;
                        rotations[r][c] = (rotations[r][c] + 1) % 4;
                        render();
                        if (bfs()[ROWS - 1][COLS - 1]) {
                            solved = true;
                            document.getElementById('circuit-status').textContent = '✅ Circuit connected!';
                            document.getElementById('circuit-status').style.color = '#00ff41';
                            setTimeout(() => onComplete('E'), 800);
                        }
                    });
                }
                grid.appendChild(cell);
            }
        }
        render();
    }
};
