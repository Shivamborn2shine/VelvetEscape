/* ============================================================
   LEVEL 8 — Advanced Circuit (Letter: O)
   8x8 pipe puzzle — path forms letter N with distractors
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level8 = {
    init(container, onComplete) {
        const PIECES = { straight: [0, 2], corner: [1, 2], tee: [0, 1, 2], empty: [] };
        const E = { t: 'empty', sr: 0, p: 0 };

        // 8x8 grid: path forms letter N (left column down, diagonal up-right, right column down)
        // N pattern: col0 top-to-bottom, diagonal from bottom-left to top-right, col7 top-to-bottom
        // Start: [0,0], End: [7,7]
        // Left stroke: (0,0)->(1,0)->(2,0)->(3,0)->(4,0)->(5,0)->(6,0)->(7,0)
        // Diagonal: (7,0)->(6,1)->(5,2)->(4,3)->(3,4)->(2,5)->(1,6)->(0,7)
        // Right stroke: (0,7)->(1,7)->(2,7)->(3,7)->(4,7)->(5,7)->(6,7)->(7,7)
        // But we need corners and straight pieces for this
        // Simplified N: left vertical down, corner at bottom, diagonal up-right via corners, corner at top-right, right vertical down

        // Let's define it as a path array and mark cells
        const pathCells = new Set();
        const layout = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => ({ t: 'empty', sr: 0, p: 0 })));

        // Left column: straight down from [0,0] to [7,0]
        // [0,0] corner (down+right-diagonal start) -> actually let's use tee/corners
        // Simpler approach: define path as connected pieces

        // Left vertical: [0,0] to [6,0] straight down, [7,0] corner
        layout[0][0] = { t: 'corner', sr: 0, p: 1 }; // connects down(2) and right... wait, corner connects [1,2] -> directions 1(right),2(down)
        // Actually corner base connections are [1,2] which is right+down. With rotation:
        // sr:0 -> [1,2] = right,down
        // sr:1 -> [2,3] = down,left  
        // sr:2 -> [3,0] = left,up
        // sr:3 -> [0,1] = up,right

        // For the N we need:
        // Left column going down: 
        layout[0][0] = { t: 'straight', sr: 0, p: 1 }; // up-down (conn 0,2)
        layout[1][0] = { t: 'straight', sr: 0, p: 1 };
        layout[2][0] = { t: 'straight', sr: 0, p: 1 };
        layout[3][0] = { t: 'straight', sr: 0, p: 1 };
        layout[4][0] = { t: 'straight', sr: 0, p: 1 };
        layout[5][0] = { t: 'straight', sr: 0, p: 1 };
        layout[6][0] = { t: 'straight', sr: 0, p: 1 };
        layout[7][0] = { t: 'corner', sr: 0, p: 1 }; // sr:0 = connects right(1),down(2)... we need up+right: sr:3 -> [0,1]
        layout[7][0] = { t: 'corner', sr: 3, p: 1 }; // up(0)+right(1) - connects to [6,0] above and [7,1] right

        // Diagonal from [7,1] up-right to [0,7] (moved 1 cell right per row up)
        // [7,1] -> [6,2] -> [5,3] -> [4,4] -> [3,5] -> [2,6] -> [1,7]
        // Each diagonal cell needs to connect up+left and down+right... 
        // Actually corner [1,2] = right+down at sr:0
        // We need up-left to down-right diagonal: connects up(0)+right(1) at entry and down(2)+left(3) at exit
        // corner sr:3 = up(0)+right(1) — this connects up and right
        // corner sr:1 = down(2)+left(3) — this connects down and left
        // For a diagonal going from bottom-left to top-right:
        // Each cell connects to the one below-left and the one above-right
        // Below-left means direction down(2) and left(3)  
        // Above-right means direction up(0) and right(1)
        // So we need a piece connecting all 4? No, just two opposite corners
        // Actually each cell on diagonal: connects to cell below-left via going down from here = direction 2, and that cell has direction 0 (up) pointing back. But diagonal cells are not adjacent vertically — they're diagonal!

        // Grid-based pipe puzzle can only connect to orthogonal neighbors. So diagonal path is not possible directly.
        // Let's make the N with orthogonal steps: 
        // Left stroke down, bottom horizontal right, then each "step" goes up-1 then right-1 to simulate diagonal, then right stroke down

        // Better approach: Use a Z-shape staircase for the diagonal part
        // Left column: [0,0]-[6,0] down
        // Bottom: [7,0] corner, go right to [7,1]
        // Staircase: [7,1] up to [6,1], right to [6,2], up to [5,2], right to [5,3]... etc
        // Until reaching [1,6], right to [1,7], then [0,7] corner
        // Right column: [0,7]-[7,7] down... but we end at [7,7]

        // Path definition:
        // Left column down: (0,0),(1,0),(2,0),(3,0),(4,0),(5,0),(6,0)
        // Bottom-left corner: (7,0)
        // Staircase up-right: (7,1),(6,1),(6,2),(5,2),(5,3),(4,3),(4,4),(3,4),(3,5),(2,5),(2,6),(1,6)
        // Top-right corner: (1,7),(0,7)
        // Right column down: (0,7) already placed, (1,7) already placed
        // Actually we need right column separate from staircase
        // (0,7),(1,7),(2,7),(3,7),(4,7),(5,7),(6,7),(7,7)
        // But (1,7) is already in staircase... let's use tee at (1,7)

        // Re-clear layout
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) layout[r][c] = { t: 'empty', sr: 0, p: 0 };

        // Left column: straight vertical
        layout[0][0] = { t: 'straight', sr: 0, p: 1 }; // up-down
        layout[1][0] = { t: 'straight', sr: 0, p: 1 };
        layout[2][0] = { t: 'straight', sr: 0, p: 1 };
        layout[3][0] = { t: 'straight', sr: 0, p: 1 };
        layout[4][0] = { t: 'straight', sr: 0, p: 1 };
        layout[5][0] = { t: 'straight', sr: 0, p: 1 };
        layout[6][0] = { t: 'straight', sr: 0, p: 1 };
        // Bottom-left: corner up+right
        layout[7][0] = { t: 'corner', sr: 3, p: 1 }; // up(0)+right(1)

        // Staircase diagonal (bottom-left to top-right)
        // (7,0) goes right to (7,1)
        layout[7][1] = { t: 'corner', sr: 2, p: 1 }; // left(3)+up(0) => sr:2=[3,0]
        layout[6][1] = { t: 'corner', sr: 0, p: 1 }; // sr:0=[1,2]=right+down => connects down to (7,1) ✓ and right to (6,2) ✓
        layout[6][2] = { t: 'corner', sr: 2, p: 1 }; // left(3)+up(0)
        layout[5][2] = { t: 'corner', sr: 0, p: 1 }; // right+down
        layout[5][3] = { t: 'corner', sr: 2, p: 1 }; // left+up
        layout[4][3] = { t: 'corner', sr: 0, p: 1 }; // right+down
        layout[4][4] = { t: 'corner', sr: 2, p: 1 }; // left+up
        layout[3][4] = { t: 'corner', sr: 0, p: 1 }; // right+down
        layout[3][5] = { t: 'corner', sr: 2, p: 1 }; // left+up
        layout[2][5] = { t: 'corner', sr: 0, p: 1 }; // right+down
        layout[2][6] = { t: 'corner', sr: 2, p: 1 }; // left+up
        layout[1][6] = { t: 'corner', sr: 0, p: 1 }; // right+down

        // Connect staircase to right column at (1,7)
        layout[1][7] = { t: 'tee', sr: 2, p: 1 }; // tee base=[0,1,2] sr:2=[2,3,0]=down,left,up => connects left(from 1,6), up(to 0,7), down(to 2,7)

        // Top of right column
        layout[0][7] = { t: 'straight', sr: 0, p: 1 }; // up-down (connects down to 1,7)

        // Right column continuing down from tee
        layout[2][7] = { t: 'straight', sr: 0, p: 1 };
        layout[3][7] = { t: 'straight', sr: 0, p: 1 };
        layout[4][7] = { t: 'straight', sr: 0, p: 1 };
        layout[5][7] = { t: 'straight', sr: 0, p: 1 };
        layout[6][7] = { t: 'straight', sr: 0, p: 1 };
        layout[7][7] = { t: 'straight', sr: 0, p: 1 };

        // Add distractor/waste pieces (rotatable but not part of path)
        layout[0][3] = { t: 'straight', sr: 1, p: 0 };
        layout[0][4] = { t: 'corner', sr: 1, p: 0 };
        layout[2][2] = { t: 'straight', sr: 0, p: 0 };
        layout[3][1] = { t: 'corner', sr: 2, p: 0 };
        layout[3][6] = { t: 'straight', sr: 1, p: 0 };
        layout[5][5] = { t: 'corner', sr: 0, p: 0 };
        layout[5][6] = { t: 'straight', sr: 0, p: 0 };
        layout[6][4] = { t: 'corner', sr: 3, p: 0 };
        layout[7][3] = { t: 'straight', sr: 1, p: 0 };
        layout[7][5] = { t: 'corner', sr: 1, p: 0 };
        layout[4][1] = { t: 'straight', sr: 1, p: 0 };
        layout[1][3] = { t: 'corner', sr: 0, p: 0 };

        const ROWS = 8, COLS = 8;
        let rotations = layout.map(row => row.map(cell => {
            if (cell.t === 'empty') return 0;
            return (cell.sr + Math.floor(Math.random() * 3) + 1) % 4;
        }));

        container.innerHTML = `
            <div class="puzzle-panel">
                <div class="circuit-label" style="color:#ff69b4;">⚡ Power: top-left → 💡 Output: bottom-right</div>
                <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-dim);margin-bottom:8px;">⚠️ Some tiles are decoys! The path forms a letter...</div>
                <div class="circuit-grid" id="adv-circuit-grid" style="grid-template-columns:repeat(${COLS},46px);"></div>
                <div class="circuit-label" id="adv-circuit-status">Rotate tiles to connect the circuit</div>
            </div>
        `;

        const grid = document.getElementById('adv-circuit-grid');
        function getConns(type, rot) { return (PIECES[type] || []).map(d => (d + rot) % 4); }

        function renderPipe(type, rot) {
            const conns = getConns(type, 0);
            if (!conns.length) return '';
            const ends = { 0: [23, 3], 1: [43, 23], 2: [23, 43], 3: [3, 23] };
            const color = '#ff69b4';
            let lines = '';
            conns.forEach(d => { const [ex, ey] = ends[d]; lines += `<line class="pipe-line" x1="23" y1="23" x2="${ex}" y2="${ey}" style="stroke:${color};"/>`; });
            lines += `<circle cx="23" cy="23" r="3" fill="${color}" class="pipe-line"/>`;
            return `<svg class="pipe-svg" viewBox="0 0 46 46" style="transform:rotate(${rot * 90}deg)">${lines}</svg>`;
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
                cell.style.width = '46px'; cell.style.height = '46px';
                const isWaste = !layout[r][c].p && layout[r][c].t !== 'empty';
                if (r === 0 && c === 0) cell.classList.add('start');
                if (r === ROWS - 1 && c === COLS - 1) cell.classList.add('end');
                if (vis[r][c]) cell.classList.add('connected');
                cell.innerHTML = renderPipe(layout[r][c].t, rotations[r][c]);
                if (vis[r][c]) cell.querySelectorAll('.pipe-line').forEach(l => { l.classList.add('powered'); l.style.stroke = '#ff69b4'; });
                if (layout[r][c].t !== 'empty') {
                    cell.style.borderColor = 'rgba(255,105,180,0.15)';
                    cell.addEventListener('click', () => {
                        if (solved) return;
                        rotations[r][c] = (rotations[r][c] + 1) % 4;
                        render();
                        if (bfs()[ROWS - 1][COLS - 1]) {
                            solved = true;
                            document.getElementById('adv-circuit-status').textContent = '✅ Circuit connected!';
                            document.getElementById('adv-circuit-status').style.color = '#00ff41';
                            setTimeout(() => onComplete('O'), 800);
                        }
                    });
                }
                grid.appendChild(cell);
            }
        }
        render();
    }
};
