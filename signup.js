
function showToast(message, type = 'success', ms = 1600) {
    const cont = document.getElementById('toast-container');
    if (!cont) return;
    const t = document.createElement('div');
    t.className = 'toast ' + (type === 'error' ? 'error' : type === 'info' ? 'info' : 'success');
    t.innerText = message;
    cont.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; }, ms - 250);
    setTimeout(() => t.remove(), ms);
}


function safeGetUsers() {
    try {
        const raw = sessionStorage.getItem('users');
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function safeSetUsers(users) {
    try {
        sessionStorage.setItem('users', JSON.stringify(users));
        return true;
    } catch {
        return false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signupForm');
    const btn = document.getElementById('signupBtn');

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        btn.disabled = true;

        const uname = document.getElementById('su-username').value.trim();
        const email = document.getElementById('su-email').value.trim();
        const pwd = document.getElementById('su-password').value;
        const pwd2 = document.getElementById('su-password2').value;

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validation
        if (!uname || !email || !pwd || !pwd2) {
            showToast('Please fill all fields', 'error');
            btn.disabled = false;
            return;
        }
        if (!emailRegex.test(email)) {
            showToast('Enter a valid email', 'error');
            btn.disabled = false;
            return;
        }
        if (pwd.length < 4) {
            showToast('Password must be at least 4 characters', 'error');
            btn.disabled = false;
            return;
        }
        if (pwd !== pwd2) {
            showToast('Passwords do not match', 'error');
            btn.disabled = false;
            return;
        }

        const users = safeGetUsers();
        const exists = users.some(u => (u.username || '').toLowerCase() === uname.toLowerCase());
        if (exists) {
            showToast('Username already exists', 'error');
            btn.disabled = false;
            return;
        }

        users.push({ username: uname, email, password: pwd, created: new Date().toISOString() });
        if (!safeSetUsers(users)) {
            showToast('Failed to save user', 'error');
            btn.disabled = false;
            return;
        }

        showToast('Account created — redirecting...', 'success', 1500);
        setTimeout(() => { window.location.href = 'login.html'; }, 1000);
    });
});
