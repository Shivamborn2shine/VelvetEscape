/* ============================================================
   LEVEL 6 — Final Decryption (Letter: T)
   Multi-word Caesar cipher — smooth slider, no green hints
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level6 = {
    init(container, onComplete) {
        const words = [
            { plain: 'THE', shift: 5 },
            { plain: 'DOOR', shift: 11 },
            { plain: 'IS', shift: 7 },
            { plain: 'NOW', shift: 19 },
            { plain: 'OPEN', shift: 3 }
        ];
        let solved = false;
        let currentShifts = words.map(() => 0);

        function caesarShift(text, shift) {
            return text.split('').map(ch => {
                if (ch >= 'A' && ch <= 'Z')
                    return String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26 + 26) % 26 + 65);
                return ch;
            }).join('');
        }

        const encrypted = words.map(w => caesarShift(w.plain, w.shift));

        function render() {
            const decrypted = encrypted.map((enc, i) => caesarShift(enc, -currentShifts[i]));

            container.innerHTML = `
                <div class="puzzle-panel" style="max-width:650px;">
                    <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-dim);margin-bottom:16px;">
                        🔐 Each word is encrypted with a DIFFERENT shift — crack them all!
                    </div>
                    <div style="display:flex;flex-direction:column;gap:16px;">
                        ${encrypted.map((enc, i) => `
                            <div style="background:rgba(255,214,10,0.04);border:1px solid rgba(255,214,10,0.15);border-radius:12px;padding:16px;">
                                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                                    <div>
                                        <div class="cipher-label">WORD ${i + 1} — ENCRYPTED</div>
                                        <div style="font-family:var(--font-mono);font-size:18px;color:var(--text-dim);letter-spacing:3px;">${enc}</div>
                                    </div>
                                    <div style="text-align:right;">
                                        <div class="cipher-label">DECRYPTED</div>
                                        <div id="dec-word-${i}" style="font-family:var(--font-mono);font-size:18px;color:var(--l6);letter-spacing:3px;font-weight:700;">${decrypted[i]}</div>
                                    </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:12px;">
                                    <span id="shift-label-${i}" style="font-family:var(--font-mono);font-size:12px;color:var(--text-dim);min-width:60px;">Shift: ${currentShifts[i]}</span>
                                    <input type="range" class="cipher-slider" min="0" max="25" step="1" value="${currentShifts[i]}" data-word="${i}" style="flex:1;">
                                </div>
                            </div>`).join('')}
                    </div>
                    <button class="btn-submit" id="cipher-submit" style="margin-top:20px;background:linear-gradient(135deg,var(--l6),#ccaa00);">
                        DECRYPT & SUBMIT
                    </button>
                    <div id="cipher-feedback" style="margin-top:12px;font-family:var(--font-mono);font-size:13px;"></div>
                </div>
            `;

            container.querySelectorAll('.cipher-slider').forEach(slider => {
                slider.addEventListener('input', () => {
                    if (solved) return;
                    const idx = parseInt(slider.dataset.word);
                    currentShifts[idx] = parseInt(slider.value);
                    // Update only text — no re-render for smooth sliding
                    const dec = caesarShift(encrypted[idx], -currentShifts[idx]);
                    document.getElementById('dec-word-' + idx).textContent = dec;
                    document.getElementById('shift-label-' + idx).textContent = 'Shift: ' + currentShifts[idx];
                });
            });

            container.querySelector('#cipher-submit').addEventListener('click', () => {
                if (solved) return;
                const dec = encrypted.map((enc, i) => caesarShift(enc, -currentShifts[i]));
                const allOk = dec.every((d, i) => d === words[i].plain);
                const fb = document.getElementById('cipher-feedback');
                if (allOk) {
                    solved = true;
                    fb.textContent = '✅ All words decrypted!';
                    fb.style.color = '#00ff41';
                    setTimeout(() => onComplete('T'), 800);
                } else {
                    const wrong = dec.filter((d, i) => d !== words[i].plain).length;
                    fb.textContent = `❌ ${wrong} word${wrong > 1 ? 's' : ''} incorrect. Try again!`;
                    fb.style.color = '#ff5050';
                }
            });
        }
        render();
    }
};
