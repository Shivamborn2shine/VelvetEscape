/* ============================================================
   CHARACTERS — Character definitions & selection logic
   ============================================================ */
window.GameCharacters = {
    data: [
        {
            id: 'byte',
            name: 'Byte',
            role: 'Robot Explorer',
            emoji: '🤖',
            color: '#00bfff',
            gradient: 'linear-gradient(135deg, #0088cc, #00bfff)',
            desc: 'Calculates every move'
        },
        {
            id: 'pixel',
            name: 'Pixel',
            role: 'Code Hacker',
            emoji: '👩‍💻',
            color: '#00ff41',
            gradient: 'linear-gradient(135deg, #009926, #00ff41)',
            desc: 'Breaks through firewalls'
        },
        {
            id: 'nano',
            name: 'Nano',
            role: 'Data Scientist',
            emoji: '🔬',
            color: '#c77dff',
            gradient: 'linear-gradient(135deg, #9933cc, #c77dff)',
            desc: 'Analyzes every pattern'
        },
        {
            id: 'velvet',
            name: 'Velvet',
            role: 'Shadow Agent',
            emoji: '🕵️',
            color: '#e040fb',
            gradient: 'linear-gradient(135deg, #9c27b0, #e040fb)',
            desc: 'Moves unseen through systems'
        },
        {
            id: 'volt',
            name: 'Volt',
            role: 'Circuit Engineer',
            emoji: '⚡',
            color: '#ffb703',
            gradient: 'linear-gradient(135deg, #cc8800, #ffb703)',
            desc: 'Powers through puzzles'
        }
    ],

    renderGrid(containerId, onSelect) {
        const grid = document.getElementById(containerId);
        grid.innerHTML = '';
        this.data.forEach(char => {
            const card = document.createElement('div');
            card.className = 'char-card';
            card.dataset.charId = char.id;
            card.innerHTML = `
                <div class="char-avatar" style="background: ${char.gradient};">
                    <span>${char.emoji}</span>
                </div>
                <div class="char-name">${char.name}</div>
                <div class="char-role">${char.role}</div>
            `;
            card.addEventListener('click', () => {
                grid.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                onSelect(char);
            });
            grid.appendChild(card);
        });
    }
};
