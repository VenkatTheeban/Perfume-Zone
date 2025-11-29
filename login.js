// Login & Profile

function buildProfileButton() {
  const loginState = document.getElementById("loginState");
  if (!loginState) return;

  const logged = sessionStorage.getItem("loggedIn") === "true";
  loginState.innerHTML = "";
  if (logged) {
    const username = sessionStorage.getItem("username") || "User";
    loginState.innerHTML = `
      <div class="profile-wrapper">
        <button id="profileBtn" class="profile-btn" aria-expanded="false"><span class="profile-icon">👤</span></button>
        <div class="profile-dropdown" id="profileDropdown">
          <div style="padding:8px 10px; font-weight:700;">${username}</div>
          <button id="profileView">Profile</button>
          <button id="profileLogout">Logout</button>
        </div>
      </div>
    `;
    document.getElementById("profileBtn").addEventListener("click", (ev) => {
      const dd = document.getElementById("profileDropdown");
      dd.classList.toggle("show");
    });

    document.getElementById("profileLogout").addEventListener("click", (ev) => {
      sessionStorage.removeItem("loggedIn");
      sessionStorage.removeItem("username");
      buildProfileButton();
      if (typeof showToast === 'function') showToast("Logged out", "info", 1000);
    });

    document.getElementById("profileView").addEventListener("click", (ev) => {
      if (typeof showToast === 'function') showToast("Profile (demo)", "info", 900);
      document.getElementById("profileDropdown").classList.remove("show");
    });

    // hide dropdown on outside click
    document.addEventListener("click", (ev) => {
      const dd = document.getElementById("profileDropdown");
      const btn = document.getElementById("profileBtn");
      if (!dd || !btn) return;
      if (!dd.contains(ev.target) && ev.target !== btn && !btn.contains(ev.target)) {
        dd.classList.remove("show");
      }
    });

  } else {
    loginState.innerHTML = `<a class="login-btn" href="login.html">Login</a>`;
  }
}


document.addEventListener("click", (e) => {
  if (e.target && e.target.classList && e.target.classList.contains("btn-buy")) {
    const card = e.target.closest(".card");
    if (!card) return;
    const name = card.querySelector("h3").innerText;
    const img = card.querySelector("img").src;
    const price = parseInt(card.querySelector(".price").innerText.replace(/[^0-9]/g, ""), 10) || 0;
    const product = { name, img, price };
    sessionStorage.setItem("orderItem", JSON.stringify(product));

    if (sessionStorage.getItem("loggedIn") === "true") {
      window.location.href = "checkout.html";
    } else {
      sessionStorage.setItem("afterLogin", "checkout.html");
      if (typeof showToast === 'function') showToast("Please login to continue", "info", 900);
      setTimeout(() => window.location.href = "login.html", 700);
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  buildProfileButton();
  if (typeof updateCartUI === 'function') updateCartUI();

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const uname = (document.getElementById("username") || {}).value || "";
      const pwd = (document.getElementById("password") || {}).value || "";

      const users = JSON.parse(sessionStorage.getItem("users") || "[]");
      // keep user list only for this session (temporary login data)


      let matched = users.find(u => u.username.toLowerCase() === uname.trim().toLowerCase() && u.password === pwd);


      if (!matched) {
        if (uname.trim() === "test" && pwd.trim() === "1234") {
          matched = { username: "test" };
        }
      }

      if (matched) {
        sessionStorage.setItem("loggedIn", "true");
        sessionStorage.setItem("username", (matched.username || uname.trim()));
        if (typeof showToast === 'function') showToast("Login successful", "success", 1200);

        const after = sessionStorage.getItem("afterLogin") || "index.html";
        sessionStorage.removeItem("afterLogin");
        setTimeout(() => window.location.href = after, 900);
      } else {
        if (typeof showToast === 'function') showToast("Invalid username or password", "error", 1400);
      }
    });
  }
});
