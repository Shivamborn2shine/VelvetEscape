/* ============================================================
   LEVEL 10 — Advanced Code Breaker (Letter: T)
   Harder: More lines, two functions, trickier ordering
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level10 = {
    init(container, onComplete) {
        const correctOrder = [
            'def calculate_key():',
            '    base = 7',
            '    multiplier = 3',
            '    return base * multiplier',
            '',
            'def unlock_vault():',
            '    key = calculate_key()',
            '    code = str(key) + "X"',
            '    if code == "21X":',
            '        vault = "OPENED"',
            '    return vault'
        ];

        let shuffled = correctOrder.filter(l => l !== '');
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        while (shuffled.every((v, i) => v === correctOrder.filter(l => l !== '')[i])) {
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
        }

        let currentOrder = [...shuffled];
        let dragIdx = null;
        const correctNoEmpty = correctOrder.filter(l => l !== '');

        container.innerHTML = `
            <div class="puzzle-panel" style="max-width:650px;">
                <div style="font-family:var(--font-mono);font-size:12px;color:#00e5ff;margin-bottom:8px;">
                    🐍 <strong>ADVANCED:</strong> Fix TWO functions — drag blocks into the correct order
                </div>
                <div class="code-workspace">
                    <div class="code-drop-zone" id="adv-code-zone" style="border-color:rgba(0,229,255,0.2);"></div>
                </div>
                <div style="display:flex;gap:12px;justify-content:center;">
                    <button class="btn-submit" id="adv-code-run" style="background:linear-gradient(135deg,#00e5ff,#0097a7);">▶ RUN CODE</button>
                    <button class="btn-submit" id="adv-code-reset" style="background:linear-gradient(135deg,#666,#444);">↻ RESET</button>
                </div>
                <div class="code-output" id="adv-code-output" style="display:none;"></div>
            </div>
        `;

        function escapeHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

        function renderBlocks() {
            const zone = document.getElementById('adv-code-zone');
            zone.innerHTML = '';
            currentOrder.forEach((line, idx) => {
                const block = document.createElement('div');
                block.className = 'code-block';
                block.draggable = true;
                block.style.borderColor = 'rgba(0,229,255,0.2)';
                block.innerHTML = `<span class="code-line-num">${idx + 1}</span><span class="code-line-text" style="color:#00e5ff;">${escapeHtml(line)}</span>`;

                block.addEventListener('dragstart', e => { dragIdx = idx; block.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
                block.addEventListener('dragend', () => { block.classList.remove('dragging'); dragIdx = null; });
                block.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; });
                block.addEventListener('drop', e => {
                    e.preventDefault();
                    if (dragIdx === null || dragIdx === idx) return;
                    const item = currentOrder.splice(dragIdx, 1)[0];
                    currentOrder.splice(idx, 0, item);
                    renderBlocks();
                });
                zone.appendChild(block);
            });
        }

        document.getElementById('adv-code-run').addEventListener('click', () => {
            const output = document.getElementById('adv-code-output');
            output.style.display = 'block';
            const blocks = document.querySelectorAll('#adv-code-zone .code-block');
            let allCorrect = true;

            currentOrder.forEach((line, idx) => {
                if (line === correctNoEmpty[idx]) {
                    blocks[idx].classList.add('correct'); blocks[idx].classList.remove('wrong');
                    blocks[idx].style.borderColor = '#00ff41';
                } else {
                    blocks[idx].classList.add('wrong'); blocks[idx].classList.remove('correct');
                    blocks[idx].style.borderColor = '#ff5050';
                    allCorrect = false;
                }
            });

            if (allCorrect) {
                output.innerHTML = `<span class="success">$ python vault.py\n> Running calculate_key()... key = 21\n> Running unlock_vault()... code = "21X"\n> Output: "OPENED" ✅\n\nAll functions correct!</span>`;
                setTimeout(() => onComplete('T'), 1200);
            } else {
                output.innerHTML = `<span class="error">$ python vault.py\n> SyntaxError: invalid function structure\n> Check the order of BOTH functions!</span>`;
            }
        });

        document.getElementById('adv-code-reset').addEventListener('click', () => {
            currentOrder = [...shuffled];
            document.getElementById('adv-code-output').style.display = 'none';
            renderBlocks();
        });

        renderBlocks();
    }
};
