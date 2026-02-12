/* ============================================================
   LEVEL 7 — Advanced Binary (Letter: C)
   Harder: Convert hex + binary, compute result
   ASCII 67 = 'C' = 0x43
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level7 = {
    init(container, onComplete) {
        let solved = false;
        // Task: Convert 0x43 (hex) to decimal, enter via binary switches (16-bit)
        // 0x43 = 67 decimal = 01000011
        const TARGET = 67;

        let bits = Array(8).fill(0);

        container.innerHTML = `
            <div class="puzzle-panel">
                <div class="binary-target" style="border-color:rgba(255,107,107,0.3);background:rgba(255,107,107,0.05);">
                    🎯 <strong style="color:#ff6b6b;">ADVANCED:</strong> Convert hexadecimal <strong style="color:#ff6b6b;font-size:20px;">0x43</strong> to binary using the switches
                </div>
                <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-dim);margin-bottom:16px;">
                    Hint: First convert hex to decimal, then to binary
                </div>
                <div class="binary-switches" id="adv-binary-switches"></div>
                <div class="binary-readout" style="margin-top:12px;">
                    Binary: <span id="adv-bin-display" style="color:#ff6b6b;">00000000</span> |
                    Decimal: <span id="adv-dec-display" style="color:#ff6b6b;">0</span> |
                    Hex: <span id="adv-hex-display" style="color:#ff6b6b;">0x00</span> |
                    ASCII: <span id="adv-ascii-display" style="color:#ff6b6b;">—</span>
                </div>
                <button class="btn-submit" id="adv-binary-submit" disabled style="margin-top:16px;background:linear-gradient(135deg,#ff6b6b,#cc4444);">SUBMIT</button>
            </div>
        `;

        const switchCont = document.getElementById('adv-binary-switches');
        const labels = [128, 64, 32, 16, 8, 4, 2, 1];
        labels.forEach((label, i) => {
            const sw = document.createElement('div');
            sw.className = 'bit-switch';
            sw.style.borderColor = 'rgba(255,107,107,0.2)';
            sw.innerHTML = `<span class="bit-label">${label}</span><span class="bit-value" style="color:#ff6b6b;">0</span>`;
            sw.addEventListener('click', () => {
                bits[i] = bits[i] ? 0 : 1;
                sw.classList.toggle('on', bits[i] === 1);
                if (bits[i]) { sw.style.borderColor = '#ff6b6b'; sw.style.boxShadow = '0 0 16px rgba(255,107,107,0.3)'; }
                else { sw.style.borderColor = 'rgba(255,107,107,0.2)'; sw.style.boxShadow = 'none'; }
                sw.querySelector('.bit-value').textContent = bits[i];
                updateDisplay();
            });
            switchCont.appendChild(sw);
        });

        function updateDisplay() {
            const binStr = bits.join('');
            const dec = parseInt(binStr, 2);
            const hex = '0x' + dec.toString(16).toUpperCase().padStart(2, '0');
            document.getElementById('adv-bin-display').textContent = binStr;
            document.getElementById('adv-dec-display').textContent = dec;
            document.getElementById('adv-hex-display').textContent = hex;
            document.getElementById('adv-ascii-display').textContent = dec >= 32 && dec <= 126 ? String.fromCharCode(dec) : '—';
            document.getElementById('adv-binary-submit').disabled = (dec !== TARGET);
        }

        document.getElementById('adv-binary-submit').addEventListener('click', () => {
            if (!solved && parseInt(bits.join(''), 2) === TARGET) {
                solved = true;
                onComplete('C');
            }
        });
    }
};
