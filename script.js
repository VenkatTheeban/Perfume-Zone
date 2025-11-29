function showToast(message, kind = "success", ms = 1500) {
  const container = document.getElementById("toast-container");
  const t = document.createElement("div");
  t.className = "toast " + (kind === "error" ? "error" : kind === "info" ? "info" : "success");
  t.innerText = message;
  container.appendChild(t);
  setTimeout(() => { t.style.transform = "translateX(12px)"; t.style.opacity = "0"; }, ms - 350);
  setTimeout(() => t.remove(), ms);
}



let cart = JSON.parse(sessionStorage.getItem("cart") || "[]");

const cartBtn = document.getElementById("Cart");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCart = document.getElementById("close-cart");
const cartOverlay = document.getElementById("cart-overlay");
const cartCountEl = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function saveCart() {
  sessionStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartUI() {
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.img}" />
      <div style="flex:1">
        <p style="margin:0;font-weight:700">${item.name}</p>
        <p style="margin:0">₹${item.price}</p>
      </div>
      <button class="cart-del" data-i="${i}">Delete</button>
    `;
    cartItemsContainer.appendChild(div);
  });
  cartTotal.innerText = total;
  cartCountEl.innerText = cart.length;
  saveCart();

  document.querySelectorAll(".cart-del").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = parseInt(e.currentTarget.dataset.i, 10);
      cart.splice(idx, 1);
      updateCartUI();
      showToast("Removed from cart", "info", 900);
    });
  });
}

// ---------- Add to Cart ----------
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-cart")) {
    const card = e.target.closest(".card");
    if (!card) return;
    const name = card.querySelector("h3").innerText;
    const img = card.querySelector("img").src;
    const price = parseInt(card.querySelector(".price").innerText.replace(/[^0-9]/g, ""), 10) || 0;
    cart.push({ name, img, price });
    updateCartUI();
    showToast("Added to cart", "success", 900);
  }
});

// ---------- Contact Form ----------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cname").value.trim();
    const email = document.getElementById("cemail").value.trim();
    const msg = document.getElementById("cmessage").value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !msg) {
      showToast("Please fill all fields", "error");
      return;
    }
    if (!emailRegex.test(email)) {
      showToast("Enter valid email", "error");
      return;
    }

    showToast("✅ Message Sent Successfully!", "success");
    contactForm.reset();
  });
}

// ---------- Product Search ----------
const searchBox = document.getElementById("searchBox");

if (searchBox) {
  const noResultMsg = document.createElement("p");
  noResultMsg.id = "noResultMsg";
  noResultMsg.textContent = "No products found";
  noResultMsg.style.display = "none";
  noResultMsg.className = "no-result";
  document.querySelector("#products").after(noResultMsg);

  searchBox.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const cards = document.querySelectorAll(".card");
    let visibleCount = 0;

    cards.forEach(card => {
      const name = card.querySelector("h3").textContent.toLowerCase();
      if (name.includes(term)) {
        card.classList.remove("hidden");
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    const toggleBtn = document.getElementById("toggleMoreBtn");
    if (term.trim() !== "") {
      toggleBtn.style.display = "none";
    } else {
      toggleBtn.style.display = "inline-block";
      const extras = document.querySelectorAll(".card.extra");
      extras.forEach(el => el.classList.add("hidden"));
    }

    if (visibleCount === 0) {
      noResultMsg.style.display = "block";
    } else {
      noResultMsg.style.display = "none";
    }
  });
}

// ---------- View More / View Less Products ----------
const toggleMoreBtn = document.getElementById("toggleMoreBtn");
if (toggleMoreBtn) {
  const allExtras = Array.from(document.querySelectorAll("#products .card.extra"));
  let visibleCount = 0;
  const step = 4;

  toggleMoreBtn.addEventListener("click", () => {
    if (visibleCount < allExtras.length) {
      const nextBatch = allExtras.slice(visibleCount, visibleCount + step);
      nextBatch.forEach(el => el.classList.remove("hidden"));
      visibleCount += step;

      if (visibleCount >= allExtras.length) {
        toggleMoreBtn.textContent = "View Less Products";
      }
    } else {
      allExtras.forEach(el => el.classList.add("hidden"));
      visibleCount = 0;
      toggleMoreBtn.textContent = "View More Products";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}


if (cartBtn) cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("show");
});
if (closeCart) closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("show");
});
if (cartOverlay) cartOverlay.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("show");
});

document.addEventListener("DOMContentLoaded", updateCartUI);

// Scroll to Top Button 
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
