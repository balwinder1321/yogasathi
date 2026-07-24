/**
 * YogaSathi — Firebase Configuration
 * ====================================
 * Project: Daily Yoga Maa (dailyyogamaa)
 * Configured for Firebase v9 Compat SDK via CDN
 * Auth: Email/Password + Google Sign-In + Phone
 */

// ── Firebase SDK (v9 Compat) loaded via CDN in each HTML ──
//   <script src="https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js"></script>
//   <script src="https://www.gstatic.com/firebasejs/10.7.1/firebase-auth-compat.js"></script>
//   <script src="https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore-compat.js"></script>

// ── Firebase Project Config ────────────────────────────────
const firebaseConfig = {
  apiKey:            "AIzaSyAA0ODNdjWcCTWw0ZDWGm9mSzLZypUzxRc",
  authDomain:        "dailyyogamaa.firebaseapp.com",
  projectId:         "dailyyogamaa",
  storageBucket:     "dailyyogamaa.firebasestorage.app",
  messagingSenderId: "176996004026",
  appId:             "1:176996004026:web:85088846ebc850f76f5283"
};

// ── Initialize Firebase (guard against double-init) ────────
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// ── Service References ─────────────────────────────────────
const auth = firebase.auth();
const db   = firebase.firestore();

// ── Firestore Settings ─────────────────────────────────────
db.settings({ ignoreUndefinedProperties: true });

// ── Auth Persistence (keep users logged in) ────────────────
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

/**
 * Firestore Data Structure:
 * ─────────────────────────
 * users/{uid}/
 *   ├── profile: {
 *   │     name, email, joinedAt, photoURL
 *   │   }
 *   ├── stats: {
 *   │     currentStreak, longestStreak, totalSessions,
 *   │     completionPct, lastCompletedDay
 *   │   }
 *   └── dailyProgress/{YYYY-MM-DD}: {
 *         completed: boolean,
 *         dayNumber: number,
 *         exercises: string[],
 *         timestamp: serverTimestamp
 *       }
 */
