/* ============================================================
   UI — HUD, notifications, letter reveal, victory with submit
   ============================================================ */
window.GameUI = {
    init() {
        const container = document.getElementById('hud-letters');
        container.innerHTML = '';
        for (let i = 0; i < 10; i++) {
            if (i === 6) {
                const sep = document.createElement('div');
                sep.className = 'letter-separator';
                sep.textContent = '+';
                container.appendChild(sep);
            }
            const slot = document.createElement('div');
            slot.className = 'letter-slot';
            slot.dataset.index = i;
            slot.textContent = '?';
            container.appendChild(slot);
        }
        this.spawnParticles('title-particles', 15);
    },

    showHUD(character) {
        const hud = document.getElementById('hud');
        document.getElementById('hud-avatar').innerHTML = character.emoji;
        document.getElementById('hud-avatar').style.background = character.gradient;
        document.getElementById('hud-name').textContent = character.name;
        hud.classList.remove('hidden');
    },

    hideHUD() { document.getElementById('hud').classList.add('hidden'); },

    setLevel(num) {
        document.getElementById('hud-level-num').textContent = num;
    },

    addLetter(index, letter) {
        const slot = document.querySelectorAll('.letter-slot')[index];
        if (!slot) return;
        slot.textContent = letter;
        slot.classList.add('filled');
    },

    showLetterReveal(letter, color) {
        return new Promise(resolve => {
            const overlay = document.getElementById('letter-reveal');
            const charEl = document.getElementById('letter-reveal-char');
            charEl.textContent = letter;
            if (color) {
                charEl.style.background = `linear-gradient(135deg, ${color}, #fff)`;
                charEl.style.webkitBackgroundClip = 'text';
                charEl.style.webkitTextFillColor = 'transparent';
                charEl.style.backgroundClip = 'text';
            }
            overlay.classList.remove('hidden');
            setTimeout(() => {
                overlay.classList.add('hidden');
                resolve();
            }, 2200);
        });
    },

    showNotification(title, desc, icon, duration) {
        const el = document.getElementById('notification');
        document.getElementById('notification-icon').textContent = icon || '🔓';
        document.getElementById('notification-title').textContent = title;
        document.getElementById('notification-desc').textContent = desc || '';
        el.classList.remove('hidden');
        clearTimeout(this._notifTimer);
        this._notifTimer = setTimeout(() => el.classList.add('hidden'), duration || 3000);
    },

    spawnParticles(containerId, count) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 6 + 2;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDuration = (Math.random() * 8 + 6) + 's';
            p.style.animationDelay = (Math.random() * 6) + 's';
            const colors = ['rgba(108,99,255,0.4)', 'rgba(0,191,255,0.3)', 'rgba(0,255,65,0.3)', 'rgba(199,125,255,0.3)'];
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            container.appendChild(p);
        }
    },

    /* Victory screen — Step 1: show letters + word input */
    showVictorySubmit(letters, onSubmit) {
        const container = document.getElementById('victory-content');
        container.innerHTML = `
            <h2 class="victory-title">🏆 ALL PUZZLES SOLVED! 🏆</h2>
            <p style="font-family:var(--font-mono);color:var(--text-dim);font-size:13px;margin-bottom:16px;">You collected all 10 letters:</p>
            <div class="victory-word">
                ${letters.slice(0, 6).map((l, i) => `<div class="victory-letter">${l}</div>`).join('')}
            </div>
            <div style="font-family:var(--font-display);color:var(--text-dim);font-size:14px;margin:8px 0 12px;letter-spacing:4px;">+</div>
            <div class="victory-word">
                ${letters.slice(6).map((l, i) => `<div class="victory-letter" style="animation-delay:${(i + 6) * 0.2}s">${l}</div>`).join('')}
            </div>
            <div style="margin-top:24px;">
                <p style="font-family:var(--font-mono);color:var(--text-dim);font-size:13px;margin-bottom:12px;">🔐 Type the secret phrase to complete your escape:</p>
                <input type="text" id="victory-answer" class="register-input" placeholder="Type the secret words..." autocomplete="off" style="max-width:300px;margin:0 auto 12px;text-transform:uppercase;text-align:center;letter-spacing:3px;font-size:18px;">
                <div id="victory-feedback" style="font-family:var(--font-mono);font-size:13px;min-height:20px;margin-bottom:12px;"></div>
                <button class="btn btn-primary pulse-glow" id="victory-submit-btn"><span>SUBMIT ANSWER</span></button>
            </div>
        `;
        this.spawnParticles('victory-particles', 25);

        document.getElementById('victory-submit-btn').addEventListener('click', () => {
            const answer = document.getElementById('victory-answer').value;
            if (!answer.trim()) {
                document.getElementById('victory-feedback').textContent = '⚠️ Please type the secret phrase';
                document.getElementById('victory-feedback').style.color = '#ffb703';
                return;
            }
            onSubmit(answer);
        });

        // Allow Enter key
        document.getElementById('victory-answer').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') document.getElementById('victory-submit-btn').click();
        });
    },

    /* Victory screen — Step 2: show success + leaderboard */
    showVictorySuccess(timeSeconds, leaderboard, playerName) {
        const container = document.getElementById('victory-content');
        const timeStr = GameFirebase.formatTime(timeSeconds);

        let lbHTML = '';
        if (leaderboard && leaderboard.length > 0) {
            lbHTML = `
                <div class="leaderboard">
                    <h3 style="font-family:var(--font-display);color:#ffd60a;font-size:16px;margin-bottom:12px;">🏆 LEADERBOARD</h3>
                    <div class="lb-table">
                        <div class="lb-row lb-header">
                            <span class="lb-rank">#</span>
                            <span class="lb-name">Player</span>
                            <span class="lb-sid">Student ID</span>
                            <span class="lb-time">Time</span>
                        </div>
                        ${leaderboard.map((entry, i) => {
                const isMe = entry.playerName === playerName;
                const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '';
                return `
                                <div class="lb-row ${isMe ? 'lb-me' : ''}">
                                    <span class="lb-rank">${medal || (i + 1)}</span>
                                    <span class="lb-name">${entry.playerName}</span>
                                    <span class="lb-sid">${entry.studentId || ''}</span>
                                    <span class="lb-time">${entry.timeFormatted || GameFirebase.formatTime(entry.timeSeconds)}</span>
                                </div>`;
            }).join('')}
                    </div>
                </div>`;
        }

        container.innerHTML = `
            <h2 class="victory-title">🎉 YOU ESCAPED! 🎉</h2>
            <div style="font-family:var(--font-display);font-size:28px;color:#ffd60a;margin:16px 0;">VELVET COAT</div>
            <div style="font-family:var(--font-mono);color:var(--text-dim);font-size:14px;margin-bottom:8px;">⏱ Your Time</div>
            <div style="font-family:var(--font-display);font-size:36px;color:#00ff41;margin-bottom:20px;">${timeStr}</div>
            ${lbHTML}
            <button class="btn btn-primary pulse-glow" style="margin-top:20px;" onclick="location.reload()"><span>PLAY AGAIN</span></button>
        `;
        this.spawnConfetti(container);
    },

    spawnConfetti(container) {
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'victory-confetti';
        container.appendChild(confettiContainer);
        const colors = ['#ff6b6b', '#ffd60a', '#00ff41', '#00bfff', '#c77dff', '#ffb703', '#ff69b4'];
        for (let i = 0; i < 60; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.top = '-10px';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.width = (Math.random() * 8 + 4) + 'px';
            piece.style.height = (Math.random() * 8 + 4) + 'px';
            piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
            piece.style.animationDelay = (Math.random() * 3) + 's';
            confettiContainer.appendChild(piece);
        }
    }
};
