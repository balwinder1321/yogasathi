# YogaSathi 🧘

> **A premium beginner yoga web app — your 30-day daily wellness companion.**

---

## Overview

YogaSathi is a production-quality, mobile-first yoga website built with:
- **HTML5** — Semantic, accessible markup
- **CSS3** — Custom design system with glassmorphism, animations, dark mode
- **Vanilla JavaScript** — No frameworks
- **Firebase Authentication** — Email/password login, signup, forgot password
- **Cloud Firestore** — Progress tracking, streaks, completion history

Designed for **beginners, homemakers, elderly people, and families** who want to start yoga with zero experience.

---

## File Structure

```
YogaSathi/
├── index.html          ← Landing page
├── login.html          ← Login
├── signup.html         ← Sign up
├── dashboard.html      ← Main app dashboard
├── profile.html        ← User profile & stats
├── contact.html        ← Contact form
│
├── css/
│   ├── style.css       ← Core design system (variables, components, animations)
│   └── responsive.css  ← Mobile-first responsive layout
│
├── js/
│   ├── firebase-config.js  ← Firebase initialization (replace with your keys)
│   ├── auth.js             ← Authentication (login, signup, logout, forgot password)
│   ├── dashboard.js        ← 30-day yoga program + dashboard rendering
│   ├── progress.js         ← Profile stats, weekly chart, ring animation
│   └── main.js             ← Animations, scroll reveal, dark mode, ripple, etc.
│
└── README.md
```

---

## 🚀 Setup Instructions

### 1. Firebase Setup (Required)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Email/Password Authentication**:
   - Authentication → Sign-in method → Email/Password → Enable
4. Create **Cloud Firestore** database:
   - Firestore Database → Create database → Start in test mode
5. Get your config:
   - Project Settings → Your apps → Add web app → Copy config
6. Replace placeholder in `js/firebase-config.js`:
   ```js
   const firebaseConfig = {
     apiKey:            "YOUR_ACTUAL_API_KEY",
     authDomain:        "your-project.firebaseapp.com",
     projectId:         "your-project-id",
     storageBucket:     "your-project.appspot.com",
     messagingSenderId: "YOUR_SENDER_ID",
     appId:             "YOUR_APP_ID"
   };
   ```

### 2. Run Locally

Since this is pure HTML/CSS/JS, you can run it with any static server:

**Option A — VS Code Live Server:**
- Install the "Live Server" extension
- Right-click `index.html` → Open with Live Server

**Option B — Python:**
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`

**Option C — Node.js:**
```bash
npx serve .
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 Firebase Auth | Email signup, login, logout, forgot password, remember me |
| 📅 30-Day Program | Full beginner routine for each day (5–7 poses) |
| 🎥 Video Tutorials | Embedded YouTube videos for every pose |
| 📊 Progress Tracking | Firestore-backed streak, completion %, calendar |
| 🌙 Dark Mode | Toggle with localStorage persistence |
| 📱 Mobile-First | Bottom nav, touch-friendly, responsive |
| 🖥 Desktop Sidebar | Full sidebar navigation on desktop |
| 🎉 Confetti | Animated confetti on practice completion |
| 🔔 Ripple Effects | Ripple on all button clicks |
| 👁 Scroll Reveal | Intersection Observer-powered animations |
| 🌿 Floating Leaves | Animated decorative leaves |
| 💎 Glassmorphism | Glass-style cards and overlays |
| 🔢 Counters | Animated stat counters |

---

## 🎨 Design System

### Color Palette
| Token | Value | Use |
|---|---|---|
| `--bg-cream` | `#F8F9F5` | Page background |
| `--accent` | `#7CB342` | Primary green |
| `--accent-dark` | `#558B2F` | Dark green |
| `--accent-light` | `#AED581` | Light green |
| `--sage` | `#8BAD69` | Sage green |
| `--text-dark` | `#2D3748` | Body text |
| `--text-muted` | `#718096` | Subtle text |
| `--card-bg` | `#FFFFFF` | Cards |

### Typography
- **Headings**: Outfit (800 weight)
- **Body**: Inter
- **Quotes**: Playfair Display (italic)

---

## 🗄 Firestore Structure

```
users/{uid}/
  profile: { name, email, joinedAt, photoURL }
  stats: {
    currentStreak, longestStreak,
    totalSessions, completionPct, lastCompletedDay
  }
  dailyProgress/{YYYY-MM-DD}: {
    completed: boolean,
    dayNumber: number,
    exercises: string[],
    timestamp: serverTimestamp
  }

contactMessages/{auto-id}: {
  name, email, subject, message, timestamp
}
```

---

## 📋 30-Day Program Overview

| Days | Theme |
|---|---|
| 1–5 | Foundation, Breathing, Hip Opening, Strength, Balance |
| 6–10 | Back Care, Full Flow, Energy, Hip Release, Core |
| 11–30 | Rotating themes: Stress Relief, Heart Opening, Yin Restore, Spine Health, etc. |

Each day includes:
- 5–7 beginner-safe exercises
- Sanskrit names
- Duration, difficulty, target body part, calories
- Benefits, instructions, common mistakes
- Breathing tips
- Embedded YouTube tutorial

---

## 🌐 Browser Support

| Browser | Support |
|---|---|
| Chrome | ✅ Full |
| Firefox | ✅ Full |
| Safari | ✅ Full |
| Edge | ✅ Full |
| Mobile Chrome | ✅ Full |
| Mobile Safari | ✅ Full |

---

## 🔮 Future Features (Roadmap)

- [ ] AI Yoga Assistant
- [ ] Voice Instructions (Hindi/English)
- [ ] Daily Reminders (Push Notifications)
- [ ] BMI Calculator
- [ ] Water Intake Tracker
- [ ] Meditation Section
- [ ] Women's Health Yoga
- [ ] Senior Citizen Yoga
- [ ] Prenatal Yoga
- [ ] 30-Day Completion Certificate
- [ ] Admin Panel
- [ ] PWA (Progressive Web App) — installable on phone
- [ ] Offline Support (Service Worker caching)
- [ ] Music During Practice

---

## 👨‍💻 Creator

**Sardar Balwinder Singh**
B.Tech Computer Science Engineering
Kamala Institute of Technology and Science (KITS)

*"Building technology that improves everyday life."*

---

## 📄 License

MIT License — Free to use and modify.

---

*Made with ❤️ and 🧘 by Sardar Balwinder Singh*
