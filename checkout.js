let orderItem = JSON.parse(sessionStorage.getItem("orderItem")) || null;

function populateOrder() {
    if (!orderItem) {
        const cart = JSON.parse(sessionStorage.getItem("cart")) || [];
        if (cart.length > 0) orderItem = cart[0];
        else {
            if (typeof showToast === 'function') showToast("No product to checkout", "error", 1300);
            setTimeout(() => location.href = "index.html", 900);
            return;
        }
    }

    document.getElementById("side-img").src = orderItem.img;
    document.getElementById("side-name").innerText = orderItem.name;
    document.getElementById("side-price").innerText = "₹" + orderItem.price;
    document.getElementById("side-subtotal").innerText = "₹" + orderItem.price;

    const delivery = 40;
    document.getElementById("side-delivery").innerText = "₹" + delivery;
    document.getElementById("side-total").innerText = "₹" + (orderItem.price + delivery);

    document.getElementById("order-summary-card").innerHTML = `
    <div style="display:flex;gap:12px;align-items:center">
        <img src="${orderItem.img}" style="width:90px;height:90px;border-radius:8px;object-fit:cover" />
        <div>
            <div style="font-weight:800">${orderItem.name}</div>
            <div style="color:var(--muted);font-size:13px">Qty: 1</div>
            <div style="font-weight:800;margin-top:8px;color:var(--accent)">₹${orderItem.price}</div>
        </div>
    </div>
    `;
}

function goToStep(step) {
    document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
    document.querySelectorAll(".step").forEach(t => t.classList.remove("active"));
    const stepEl = document.getElementById("step" + step);
    const tabEl = document.getElementById("tab" + step);
    if (stepEl) stepEl.classList.add("active");
    if (tabEl) tabEl.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("tab1").addEventListener("click", () => goToStep(1));
document.getElementById("tab2").addEventListener("click", () => goToStep(2));
document.getElementById("tab3").addEventListener("click", () => goToStep(3));

function validateAddress() {
    const name = (document.getElementById('cname') || {}).value || "";
    const phone = (document.getElementById('cphone') || {}).value || "";
    const address = (document.getElementById('caddress') || {}).value || "";
    const email = (document.getElementById('cemail') || {}).value || "";

    const phoneDigits = phone.replace(/\D/g, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim() || !phone.trim() || !address.trim() || !email.trim()) {
        if (typeof showToast === 'function') showToast('Please fill in all fields', 'error');
        return;
    }

    if (phoneDigits.length < 10) {
        if (typeof showToast === 'function') showToast('Enter a valid phone number (10 digits)', 'error');
        return;
    }

    if (!emailRegex.test(email)) {
        if (typeof showToast === 'function') showToast('Enter a valid email', 'error');
        return;
    }

    
    const shipping = { name, phone, address, email, date: new Date().toISOString() };
    sessionStorage.setItem('lastShipping', JSON.stringify(shipping));

    goToStep(2);
}

function placeOrderAction() {
    const delivery = 40;
    const total = (orderItem ? orderItem.price : 0) + delivery;
    const order = {
        id: "ORD" + Date.now().toString().slice(-6),
        item: orderItem,
        total,
        date: new Date().toISOString()
    };
    const orders = JSON.parse(sessionStorage.getItem("orders") || "[]");
    orders.push(order);
    sessionStorage.setItem("orders", JSON.stringify(orders));

    const successEl = document.getElementById("order-success");
    if (successEl) successEl.style.display = "block";
    if (typeof showToast === 'function') showToast("Order placed successfully!", "success", 1300);

    // cleanup and return home
    sessionStorage.removeItem("orderItem");
    setTimeout(() => location.href = "index.html", 1400);
}

document.getElementById('placeOrderBtn')?.addEventListener('click', placeOrderAction);

document.addEventListener("DOMContentLoaded", () => {
    // require login
    if (sessionStorage.getItem("loggedIn") !== "true") {
        sessionStorage.setItem("afterLogin", "checkout.html");
        if (typeof showToast === 'function') showToast("Please login first", "info", 1000);
        setTimeout(() => location.href = "login.html", 900);
        return;
    }
    populateOrder();
});
