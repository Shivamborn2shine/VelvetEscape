/* ============================================================
   LEVEL 5 — Code Breaker Challenge (Letter: P)
   Drag-and-drop code blocks into correct order
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level5 = {
    init(container, onComplete) {
        const correctOrder = [
            'def unlock_door():',
            '    password = ""',
            '    for i in range(4):',
            '        digit = (i + 1) * 2',
            '        password += str(digit)',
            '    if password == "2468":',
            '        return "UNLOCKED"'
        ];

        // Shuffle
        let shuffled = [...correctOrder];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        // Ensure it's actually shuffled
        while (shuffled.every((v, i) => v === correctOrder[i])) {
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
        }

        let currentOrder = [...shuffled];
        let dragIdx = null;

        container.innerHTML = `
            <div class="puzzle-panel">
                <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-dim);margin-bottom:16px;">
                    🐍 Fix the Python function — drag blocks into the correct order
                </div>
                <div class="code-workspace">
                    <div class="code-drop-zone" id="code-zone"></div>
                </div>
                <div style="display:flex;gap:12px;justify-content:center;">
                    <button class="btn-submit" id="code-run" style="background:linear-gradient(135deg, var(--l5), #1a9688);">▶ RUN CODE</button>
                    <button class="btn-submit" id="code-reset" style="background:linear-gradient(135deg, #666, #444);">↻ RESET</button>
                </div>
                <div class="code-output" id="code-output" style="display:none;"></div>
            </div>
        `;

        function renderBlocks() {
            const zone = document.getElementById('code-zone');
            zone.innerHTML = '';
            currentOrder.forEach((line, idx) => {
                const block = document.createElement('div');
                block.className = 'code-block';
                block.draggable = true;
                block.dataset.idx = idx;
                block.innerHTML = `<span class="code-line-num">${idx + 1}</span><span class="code-line-text">${escapeHtml(line)}</span>`;

                block.addEventListener('dragstart', (e) => {
                    dragIdx = idx;
                    block.classList.add('dragging');
                    e.dataTransfer.effectAllowed = 'move';
                });
                block.addEventListener('dragend', () => {
                    block.classList.remove('dragging');
                    dragIdx = null;
                });
                block.addEventListener('dragover', (e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                });
                block.addEventListener('drop', (e) => {
                    e.preventDefault();
                    if (dragIdx === null || dragIdx === idx) return;
                    const item = currentOrder.splice(dragIdx, 1)[0];
                    currentOrder.splice(idx, 0, item);
                    renderBlocks();
                });

                zone.appendChild(block);
            });
        }

        function escapeHtml(str) {
            return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }

        function checkCode() {
            const output = document.getElementById('code-output');
            output.style.display = 'block';
            const blocks = document.querySelectorAll('.code-block');
            let allCorrect = true;

            currentOrder.forEach((line, idx) => {
                if (line === correctOrder[idx]) {
                    blocks[idx].classList.add('correct');
                    blocks[idx].classList.remove('wrong');
                } else {
                    blocks[idx].classList.add('wrong');
                    blocks[idx].classList.remove('correct');
                    allCorrect = false;
                }
            });

            if (allCorrect) {
                output.innerHTML = `<span class="success">$ python unlock.py\n> Running...\n> Output: "UNLOCKED" ✅\n\nProgram executed successfully!</span>`;
                setTimeout(() => onComplete('E'), 1200);
            } else {
                output.innerHTML = `<span class="error">$ python unlock.py\n> SyntaxError: unexpected indent\n> Code order is incorrect. Try again!</span>`;
            }
        }

        document.getElementById('code-run').addEventListener('click', checkCode);
        document.getElementById('code-reset').addEventListener('click', () => {
            currentOrder = [...shuffled];
            document.getElementById('code-output').style.display = 'none';
            renderBlocks();
        });

        renderBlocks();
    }
};
