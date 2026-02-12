/* ============================================================
   FIREBASE — Leaderboard integration
   ============================================================ */
window.GameFirebase = {
    db: null,

    init() {
        const firebaseConfig = {
            apiKey: "AIzaSyDmSuganTccoI2ZsLfCYbE_93vBIEUjGNI",
            authDomain: "velvetescape-b8d55.firebaseapp.com",
            projectId: "velvetescape-b8d55",
            storageBucket: "velvetescape-b8d55.firebasestorage.app",
            messagingSenderId: "81386602274",
            appId: "1:81386602274:web:c11f8fd3d85dbb88d16f7b",
            measurementId: "G-TQ7GGKH24R"
        };
        if (typeof firebase !== 'undefined') {
            firebase.initializeApp(firebaseConfig);
            this.db = firebase.firestore();
        }
    },

    async saveResult(playerName, studentId, character, timeSeconds) {
        if (!this.db) return;
        try {
            await this.db.collection('leaderboard').add({
                playerName: playerName,
                studentId: studentId,
                character: character,
                timeSeconds: timeSeconds,
                timeFormatted: this.formatTime(timeSeconds),
                completedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        } catch (e) {
            console.error('Firebase save error:', e);
        }
    },

    async getLeaderboard(limit) {
        if (!this.db) return [];
        try {
            const snap = await this.db.collection('leaderboard')
                .orderBy('timeSeconds', 'asc')
                .limit(limit || 20)
                .get();
            return snap.docs.map(d => ({ id: d.id, ...d.data() }));
        } catch (e) {
            console.error('Firebase read error:', e);
            return [];
        }
    },

    formatTime(seconds) {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
};
