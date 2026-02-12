/* ============================================================
   LEVEL 4 — Logic Gate Puzzle (Letter: V)
   10 input buttons, 8 logic gate equations
   With tutorial/explanation and more visual interest
   Solution: A=1,B=1,C=0,D=0,E=0,F=1,G=1,H=1,I=0,J=0
   ============================================================ */
window.GameLevels = window.GameLevels || {};
window.GameLevels.level4 = {
    init(container, onComplete) {
        const INPUT_NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
        let inputs = {};
        INPUT_NAMES.forEach(n => inputs[n] = 0);
        let solved = false;
        let showTutorial = true;

        const gates = [
            { label: 'G1: (A AND B) OR C', target: 1, fn: () => (inputs.A & inputs.B) | inputs.C, hint: 'AND = both must be 1; OR = at least one is 1' },
            { label: 'G2: NOT(D) XOR E', target: 1, fn: () => ((~inputs.D & 1) ^ inputs.E), hint: 'NOT flips the bit; XOR = exactly one must be 1' },
            { label: 'G3: F AND G AND H', target: 1, fn: () => inputs.F & inputs.G & inputs.H, hint: 'All three must be 1' },
            { label: 'G4: (I OR J) AND NOT(A)', target: 0, fn: () => (inputs.I | inputs.J) & (~inputs.A & 1), hint: 'Result must be 0 — think about NOT(A)' },
            { label: 'G5: B XOR D', target: 1, fn: () => inputs.B ^ inputs.D, hint: 'XOR = inputs must differ' },
            { label: 'G6: (E AND F) OR (G AND H)', target: 1, fn: () => (inputs.E & inputs.F) | (inputs.G & inputs.H), hint: 'Either pair can satisfy the OR' },
            { label: 'G7: C XOR I', target: 0, fn: () => inputs.C ^ inputs.I, hint: 'XOR=0 means both same value' },
            { label: 'G8: NOT(J)', target: 1, fn: () => ~inputs.J & 1, hint: 'NOT(J)=1 means J must be 0' }
        ];

        function render() {
            const results = gates.map(g => ({ ...g, val: g.fn(), pass: g.fn() === g.target }));
            const allCorrect = results.every(r => r.pass);
            const correctCount = results.filter(r => r.pass).length;

            container.innerHTML = `
                <div class="puzzle-panel" style="max-width:720px;">
                    ${showTutorial ? `
                    <div style="background:rgba(255,183,3,0.06);border:1px solid rgba(255,183,3,0.2);border-radius:12px;padding:16px;margin-bottom:16px;text-align:left;">
                        <div style="font-family:var(--font-display);font-size:13px;color:var(--l4);margin-bottom:8px;">💡 LOGIC GATES — Quick Reference</div>
                        <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-dim);line-height:1.8;">
                            <div><strong style="color:var(--l4);">AND</strong> → Output is 1 only when <u>ALL</u> inputs are 1 &nbsp; (1 AND 1 = 1, anything else = 0)</div>
                            <div><strong style="color:var(--l4);">OR</strong> → Output is 1 when <u>ANY</u> input is 1 &nbsp; (0 OR 0 = 0, anything else = 1)</div>
                            <div><strong style="color:var(--l4);">XOR</strong> → Output is 1 when inputs are <u>DIFFERENT</u> &nbsp; (0⊕1 = 1, 1⊕0 = 1, same = 0)</div>
                            <div><strong style="color:var(--l4);">NOT</strong> → Flips the bit &nbsp; (NOT 0 = 1, NOT 1 = 0)</div>
                        </div>
                        <button id="close-tutorial" style="margin-top:10px;padding:4px 14px;border-radius:6px;background:rgba(255,183,3,0.15);border:1px solid rgba(255,183,3,0.3);color:var(--l4);font-family:var(--font-mono);font-size:11px;cursor:pointer;">Got it — hide this</button>
                    </div>
                    ` : `
                    <button id="show-tutorial" style="margin-bottom:12px;padding:4px 14px;border-radius:6px;background:rgba(255,183,3,0.08);border:1px solid rgba(255,183,3,0.15);color:var(--text-dim);font-family:var(--font-mono);font-size:11px;cursor:pointer;">💡 Show gate reference</button>
                    `}
                    <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-dim);margin-bottom:16px;">
                        🔧 Toggle the 10 switches so every gate output matches its target
                    </div>
                    <div class="logic-inputs" style="flex-wrap:wrap;gap:10px;" id="logic-inputs">
                        ${INPUT_NAMES.map(name => `
                            <div class="logic-input" style="position:relative;">
                                <div class="logic-label">${name}</div>
                                <button class="logic-toggle ${inputs[name] ? 'on' : 'off'}" data-input="${name}" style="transition:all 0.3s ease;">
                                    ${inputs[name]}
                                </button>
                            </div>
                        `).join('')}
                    </div>
                    <div class="logic-diagram" style="margin-top:16px;">
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                            ${results.map(r => `
                                <div class="logic-result ${r.pass ? 'pass' : 'fail'}" style="text-align:left;padding:10px 12px;position:relative;transition:all 0.3s ease;">
                                    <div style="font-size:12px;font-weight:700;">${r.label}</div>
                                    <div style="font-size:13px;margin-top:2px;">
                                        Output: <strong style="font-size:16px;">${r.val}</strong>
                                        → Need: <strong style="font-size:16px;">${r.target}</strong>
                                        ${r.pass ? '<span style="color:#00ff41;"> ✓</span>' : '<span style="color:#ff5050;"> ✗</span>'}
                                    </div>
                                    ${!r.pass && showTutorial ? `<div style="font-size:10px;color:var(--text-dim);margin-top:4px;font-style:italic;">${r.hint}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div style="margin-top:16px;">
                        <div style="font-family:var(--font-mono);font-size:13px;color:${allCorrect ? '#00ff41' : 'var(--text-dim)'};">
                            ${allCorrect ? '✅ All gates matched! Puzzle solved!' : ''}
                        </div>
                        <div style="margin-top:8px;height:6px;background:rgba(255,255,255,0.05);border-radius:3px;overflow:hidden;">
                            <div style="height:100%;width:${(correctCount / gates.length) * 100}%;background:linear-gradient(90deg,#ff5050,#ffb703,#00ff41);border-radius:3px;transition:width 0.4s ease;"></div>
                        </div>
                        <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-dim);margin-top:4px;">${correctCount}/${gates.length} gates correct</div>
                    </div>
                </div>
            `;

            // Event listeners
            container.querySelectorAll('.logic-toggle').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (solved) return;
                    const name = btn.dataset.input;
                    inputs[name] = inputs[name] ? 0 : 1;
                    render();
                    const allPass = gates.every(g => g.fn() === g.target);
                    if (allPass) {
                        solved = true;
                        setTimeout(() => onComplete('V'), 1000);
                    }
                });
            });

            const closeTut = container.querySelector('#close-tutorial');
            if (closeTut) closeTut.addEventListener('click', () => { showTutorial = false; render(); });
            const showTut = container.querySelector('#show-tutorial');
            if (showTut) showTut.addEventListener('click', () => { showTutorial = true; render(); });
        }
        render();
    }
};
