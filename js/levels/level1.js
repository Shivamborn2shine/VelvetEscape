/* ============================================================
   LEVEL 1 — Binary Cipher Room (Letter: V)
   Target: ASCII 86 = 01010110 = 'V'
   Noob mode: hides real-time readout by default
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level1 = {
    init(container, onComplete) {
        const TARGET = 86; // ASCII for 'V'
        let bits = [0, 0, 0, 0, 0, 0, 0, 0];
        let noobMode = false;

        container.innerHTML = `
            <div class="puzzle-panel">
                <div class="binary-target">
                    🎯 Target: Find the ASCII character for decimal <strong style="color:#00ff41;font-size:18px;">86</strong>
                </div>
                <div class="binary-switches" id="binary-switches"></div>
                <div class="binary-readout" id="binary-readout" style="display:none;">
                    Binary: <span id="bin-display">00000000</span> &nbsp;|&nbsp;
                    Decimal: <span id="dec-display">0</span> &nbsp;|&nbsp;
                    ASCII: <span id="ascii-display">—</span>
                </div>
                <div style="display:flex;gap:12px;justify-content:center;align-items:center;margin-top:16px;">
                    <button class="btn-submit" id="binary-submit" disabled>SUBMIT</button>
                    <button id="noob-btn" style="padding:8px 16px;border-radius:8px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);color:var(--text-dim);font-family:var(--font-mono);font-size:11px;cursor:pointer;transition:all 0.2s ease;">
                        🤓 I'm a Noob — Show Hints
                    </button>
                </div>
            </div>
        `;

        const switchContainer = document.getElementById('binary-switches');
        const labels = [128, 64, 32, 16, 8, 4, 2, 1];

        labels.forEach((label, i) => {
            const sw = document.createElement('div');
            sw.className = 'bit-switch';
            sw.innerHTML = `<span class="bit-label" style="visibility:hidden;">${label}</span><span class="bit-value">0</span>`;
            sw.addEventListener('click', () => {
                bits[i] = bits[i] ? 0 : 1;
                sw.classList.toggle('on', bits[i] === 1);
                sw.querySelector('.bit-value').textContent = bits[i];
                updateDisplay();
            });
            switchContainer.appendChild(sw);
        });

        function updateDisplay() {
            const binStr = bits.join('');
            const dec = parseInt(binStr, 2);
            if (noobMode) {
                document.getElementById('bin-display').textContent = binStr;
                document.getElementById('dec-display').textContent = dec;
                document.getElementById('ascii-display').textContent = dec >= 32 && dec <= 126 ? String.fromCharCode(dec) : '—';
            }
            document.getElementById('binary-submit').disabled = (dec !== TARGET);
        }

        document.getElementById('noob-btn').addEventListener('click', () => {
            noobMode = !noobMode;
            const readout = document.getElementById('binary-readout');
            const btn = document.getElementById('noob-btn');
            if (noobMode) {
                readout.style.display = '';
                btn.textContent = '🧠 Hide Hints';
                btn.style.borderColor = '#00ff41';
                btn.style.color = '#00ff41';
                document.querySelectorAll('.bit-label').forEach(l => l.style.visibility = 'visible');
                updateDisplay();
            } else {
                readout.style.display = 'none';
                btn.textContent = '🤓 I\'m a Noob — Show Hints';
                btn.style.borderColor = 'rgba(255,255,255,0.12)';
                btn.style.color = 'var(--text-dim)';
                document.querySelectorAll('.bit-label').forEach(l => l.style.visibility = 'hidden');
            }
        });

        document.getElementById('binary-submit').addEventListener('click', () => {
            const dec = parseInt(bits.join(''), 2);
            if (dec === TARGET) {
                onComplete('V');
            }
        });
    }
};
