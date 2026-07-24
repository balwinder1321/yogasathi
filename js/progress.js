/**
 * YogaSathi — Progress Module
 * ============================
 * Profile page stats, charts, and data binding
 */

function initProfilePage() {
  auth.onAuthStateChanged(async (user) => {
    if (!user) {
      window.location.href = 'login.html';
      return;
    }

    try {
      // Load user data
      const userDoc = await db.collection('users').doc(user.uid).get();
      const userData = userDoc.exists ? userDoc.data() : {};
      const profile  = userData.profile  || {};
      const stats    = userData.stats    || {};

      // Load completed days
      const progressSnap = await db.collection('users')
        .doc(user.uid)
        .collection('dailyProgress')
        .get();

      const completedDays = [];
      progressSnap.forEach(doc => {
        if (doc.data().completed) completedDays.push(doc.data().dayNumber);
      });

      const completionPct = Math.round((completedDays.length / 30) * 100);

      // Render profile
      renderProfileInfo(user, profile, stats, completedDays, completionPct);
      renderProfileRing(completionPct);
      renderWeeklyChart(completedDays);

    } catch (err) {
      console.error('Error loading profile:', err);
      showToast('Error loading profile data.', 'error');
    }
  });
}

function renderProfileInfo(user, profile, stats, completedDays, completionPct) {
  const displayName = user.displayName || profile.name || 'Yogi';
  const email       = user.email       || profile.email || '';

  // Avatar
  const avatarEl = document.getElementById('profileAvatar');
  if (avatarEl) {
    avatarEl.textContent = displayName[0].toUpperCase();
  }

  // Name & email
  const nameEls  = document.querySelectorAll('[data-user-name]');
  const emailEls = document.querySelectorAll('[data-user-email]');
  nameEls.forEach(el  => el.textContent = displayName);
  emailEls.forEach(el => el.textContent = email);

  // Joined date
  const joinedEl = document.getElementById('profileJoined');
  if (joinedEl && profile.joinedAt) {
    const date = profile.joinedAt.toDate ? profile.joinedAt.toDate() : new Date(profile.joinedAt);
    joinedEl.textContent = date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  // Stats
  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setEl('profileDaysCompleted', completedDays.length);
  setEl('profileStreak',        (stats.currentStreak || 0) + ' 🔥');
  setEl('profileLongest',       stats.longestStreak  || 0);
  setEl('profilePercent',       completionPct + '%');
  setEl('profileTotalSessions', stats.totalSessions  || completedDays.length);
}

function renderProfileRing(pct) {
  const circle = document.getElementById('profileProgressFill');
  const label  = document.getElementById('profileProgressPct');
  if (!circle) return;

  const r           = parseFloat(circle.getAttribute('r'));
  const circumference = 2 * Math.PI * r;

  circle.style.strokeDasharray  = circumference;
  circle.style.strokeDashoffset = circumference * (1 - pct / 100);

  if (label) label.textContent = pct + '%';
}

function renderWeeklyChart(completedDays) {
  const container = document.getElementById('weeklyChart');
  if (!container) return;

  // Group into weeks
  const weeks = [[], [], [], [], []];
  for (let i = 1; i <= 30; i++) {
    const weekIdx = Math.floor((i - 1) / 7);
    if (weekIdx < 5) {
      weeks[weekIdx].push(completedDays.includes(i));
    }
  }

  container.innerHTML = weeks.map((week, wi) => {
    const done  = week.filter(Boolean).length;
    const total = week.length;
    const pct   = total > 0 ? (done / total) * 100 : 0;

    return `
      <div style="display:flex;flex-direction:column;align-items:center;gap:0.5rem;flex:1">
        <div style="width:100%;background:var(--bg-cream-dark);border-radius:8px;height:120px;position:relative;overflow:hidden">
          <div style="
            position:absolute;bottom:0;left:0;right:0;
            height:${pct}%;
            background:linear-gradient(180deg,var(--accent-light),var(--accent));
            border-radius:8px;
            transition:height 1s ease;
            display:flex;align-items:flex-start;justify-content:center;
            padding-top:4px;
          ">
            ${pct > 20 ? `<span style="color:white;font-size:0.7rem;font-weight:700">${done}/${total}</span>` : ''}
          </div>
        </div>
        <span style="font-size:0.72rem;color:var(--text-muted);font-weight:600">Wk ${wi + 1}</span>
      </div>
    `;
  }).join('');
}

// ── Edit Profile ───────────────────────────────────────────
function initEditProfile() {
  const form = document.getElementById('editProfileForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn  = form.querySelector('[type="submit"]');
    const name = document.getElementById('editName').value.trim();

    if (!name) {
      showToast('Please enter your name.', 'warning');
      return;
    }

    setButtonLoading(btn, true);

    try {
      const user = auth.currentUser;
      if (!user) return;

      await user.updateProfile({ displayName: name });
      await db.collection('users').doc(user.uid).update({ 'profile.name': name });

      showToast('✅ Profile updated successfully!', 'success');
      document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = name);

    } catch (err) {
      showToast('Error updating profile. Please try again.', 'error');
    } finally {
      setButtonLoading(btn, false);
    }
  });
}

// ── Logout Button ──────────────────────────────────────────
function initLogoutButton() {
  const logoutBtns = document.querySelectorAll('[id="logoutBtn"], [data-logout]');
  logoutBtns.forEach(btn => {
    btn.addEventListener('click', () => logout());
  });
}

// ── Init ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initProfilePage();
  initEditProfile();
  initLogoutButton();
});
