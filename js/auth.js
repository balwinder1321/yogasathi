/**
 * YogaSathi — Authentication Module
 * ===================================
 * Handles: Email Signup/Login, Google Sign-In, Logout, Forgot Password
 */

// ── Google Sign-In ─────────────────────────────────────────
async function signInWithGoogle() {
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    const result = await auth.signInWithPopup(provider);
    const user   = result.user;
    const isNew  = result.additionalUserInfo?.isNewUser;

    // Create/update Firestore profile for new Google users
    if (isNew) {
      await db.collection('users').doc(user.uid).set({
        profile: {
          name:     user.displayName || 'Yogi',
          email:    user.email,
          joinedAt: firebase.firestore.FieldValue.serverTimestamp(),
          photoURL: user.photoURL || null
        },
        stats: {
          currentStreak:    0,
          longestStreak:    0,
          totalSessions:    0,
          completionPct:    0,
          lastCompletedDay: null
        }
      });
      showToast('🎉 Welcome to YogaSathi! Your journey begins!', 'success');
    } else {
      showToast('✅ Welcome back! Let\'s do some yoga!', 'success');
    }

    setTimeout(() => window.location.href = 'dashboard.html', 1200);
    return { success: true };
  } catch (err) {
    if (err.code === 'auth/popup-closed-by-user') return { success: false, error: null };
    return { success: false, error: getAuthError(err.code) };
  }
}

// ── Init Google Buttons ────────────────────────────────────
function initGoogleSignIn() {
  const btns = document.querySelectorAll('[id="googleSignInBtn"], .google-signin-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', async () => {
      const originalHTML = btn.innerHTML;
      btn.disabled  = true;
      btn.innerHTML = '<span class="btn-spinner" style="border-top-color:#4285F4"></span> Signing in...';
      const result  = await signInWithGoogle();
      if (!result.success && result.error) {
        showToast(result.error, 'error');
      }
      btn.disabled  = false;
      btn.innerHTML = originalHTML;
    });
  });
}

// ── Auth State Observer ────────────────────────────────────
function initAuthStateObserver(redirectIfLoggedIn = false, redirectIfLoggedOut = false) {
  auth.onAuthStateChanged((user) => {
    if (user) {
      // User is logged in
      if (redirectIfLoggedIn) {
        window.location.href = 'dashboard.html';
      }
      // Update UI elements that show user info
      updateUserUI(user);
    } else {
      // User is logged out
      if (redirectIfLoggedOut) {
        window.location.href = 'login.html';
      }
    }
  });
}

// ── Update UI with User Data ───────────────────────────────
function updateUserUI(user) {
  const nameEls   = document.querySelectorAll('[data-user-name]');
  const emailEls  = document.querySelectorAll('[data-user-email]');
  const avatarEls = document.querySelectorAll('[data-user-avatar]');

  const displayName = user.displayName || user.email?.split('@')[0] || 'Yogi';
  const email       = user.email || '';

  nameEls.forEach(el   => el.textContent = displayName);
  emailEls.forEach(el  => el.textContent = email);
  avatarEls.forEach(el => {
    if (user.photoURL) {
      el.src = user.photoURL;
    } else {
      el.textContent = displayName[0].toUpperCase();
    }
  });
}

// ── Signup ─────────────────────────────────────────────────
async function signUp(name, email, password) {
  try {
    const userCred = await auth.createUserWithEmailAndPassword(email, password);
    const user     = userCred.user;

    // Update display name
    await user.updateProfile({ displayName: name });

    // Create user profile in Firestore
    await db.collection('users').doc(user.uid).set({
      profile: {
        name:     name,
        email:    email,
        joinedAt: firebase.firestore.FieldValue.serverTimestamp(),
        photoURL: null
      },
      stats: {
        currentStreak:    0,
        longestStreak:    0,
        totalSessions:    0,
        completionPct:    0,
        lastCompletedDay: null
      }
    });

    showToast('🎉 Welcome to YogaSathi! Your journey begins!', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
    return { success: true };
  } catch (err) {
    return { success: false, error: getAuthError(err.code) };
  }
}

// ── Login ──────────────────────────────────────────────────
async function login(email, password, remember = true) {
  try {
    const persistence = remember
      ? firebase.auth.Auth.Persistence.LOCAL
      : firebase.auth.Auth.Persistence.SESSION;

    await auth.setPersistence(persistence);
    await auth.signInWithEmailAndPassword(email, password);

    showToast('✅ Welcome back! Let\'s do some yoga!', 'success');
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
    return { success: true };
  } catch (err) {
    return { success: false, error: getAuthError(err.code) };
  }
}

// ── Logout ─────────────────────────────────────────────────
async function logout() {
  try {
    await auth.signOut();
    showToast('👋 See you soon! Keep up your yoga practice!', 'success');
    setTimeout(() => window.location.href = 'index.html', 1500);
  } catch (err) {
    showToast('Error signing out. Please try again.', 'error');
  }
}

// ── Forgot Password ────────────────────────────────────────
async function sendPasswordReset(email) {
  try {
    await auth.sendPasswordResetEmail(email);
    return { success: true };
  } catch (err) {
    return { success: false, error: getAuthError(err.code) };
  }
}

// ── Error Messages ─────────────────────────────────────────
function getAuthError(code) {
  const errors = {
    'auth/email-already-in-use':    'This email is already registered. Try logging in.',
    'auth/weak-password':           'Password should be at least 6 characters.',
    'auth/invalid-email':           'Please enter a valid email address.',
    'auth/user-not-found':          'No account found with this email.',
    'auth/wrong-password':          'Incorrect password. Try again.',
    'auth/too-many-requests':       'Too many failed attempts. Please try again later.',
    'auth/network-request-failed':  'Network error. Check your internet connection.',
    'auth/invalid-credential':      'Invalid email or password. Please try again.',
    'auth/user-disabled':           'This account has been disabled.',
  };
  return errors[code] || 'An error occurred. Please try again.';
}

// ── Toast Notification ─────────────────────────────────────
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-msg">${message}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ── Form Validation ────────────────────────────────────────
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  const errorEl = document.getElementById(fieldId + 'Error');
  field.style.borderColor = '#E53E3E';
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
}

function clearFieldError(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.style.borderColor = '';
  const errorEl = document.getElementById(fieldId + 'Error');
  if (errorEl) errorEl.style.display = 'none';
}

// ── Loading State ──────────────────────────────────────────
function setButtonLoading(btn, loading, text = '') {
  if (loading) {
    btn.disabled = true;
    btn.dataset.originalText = btn.innerHTML;
    btn.innerHTML = `<span class="btn-spinner"></span> Loading...`;
  } else {
    btn.disabled = false;
    btn.innerHTML = text || btn.dataset.originalText || 'Submit';
  }
}

// ── Init Signup Form ───────────────────────────────────────
function initSignupForm() {
  const form       = document.getElementById('signupForm');
  const submitBtn  = document.getElementById('signupBtn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name     = document.getElementById('signupName').value.trim();
    const email    = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm  = document.getElementById('signupConfirm').value;

    let valid = true;

    if (!name) {
      showFieldError('signupName', 'Name is required');
      valid = false;
    } else clearFieldError('signupName');

    if (!validateEmail(email)) {
      showFieldError('signupEmail', 'Enter a valid email address');
      valid = false;
    } else clearFieldError('signupEmail');

    if (!validatePassword(password)) {
      showFieldError('signupPassword', 'Password must be at least 6 characters');
      valid = false;
    } else clearFieldError('signupPassword');

    if (password !== confirm) {
      showFieldError('signupConfirm', 'Passwords do not match');
      valid = false;
    } else clearFieldError('signupConfirm');

    if (!valid) return;

    setButtonLoading(submitBtn, true);
    const result = await signUp(name, email, password);
    setButtonLoading(submitBtn, false);

    if (!result.success) {
      showToast(result.error, 'error');
    }
  });
}

// ── Init Login Form ────────────────────────────────────────
function initLoginForm() {
  const form      = document.getElementById('loginForm');
  const submitBtn = document.getElementById('loginBtn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email    = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('rememberMe')?.checked ?? true;

    let valid = true;

    if (!validateEmail(email)) {
      showFieldError('loginEmail', 'Enter a valid email address');
      valid = false;
    } else clearFieldError('loginEmail');

    if (!password) {
      showFieldError('loginPassword', 'Password is required');
      valid = false;
    } else clearFieldError('loginPassword');

    if (!valid) return;

    setButtonLoading(submitBtn, true);
    const result = await login(email, password, remember);
    setButtonLoading(submitBtn, false);

    if (!result.success) {
      showToast(result.error, 'error');
    }
  });

  // Forgot password
  const forgotLink = document.getElementById('forgotPasswordLink');
  if (forgotLink) {
    forgotLink.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      if (!validateEmail(email)) {
        showToast('Please enter your email address first.', 'warning');
        return;
      }
      const result = await sendPasswordReset(email);
      if (result.success) {
        showToast('📧 Password reset email sent! Check your inbox.', 'success');
      } else {
        showToast(result.error, 'error');
      }
    });
  }
}
