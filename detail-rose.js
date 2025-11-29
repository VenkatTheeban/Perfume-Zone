// detail page small behaviour: add to cart / buy now
document.addEventListener('DOMContentLoaded', () => {
    const buyBtn = document.getElementById('buyNow');
    const addBtn = document.getElementById('addCart');

    const product = {
        name: 'Rose Essence',
        img: document.querySelector('img[alt="Rose Essence"]').src,
        price: 799
    };

    addBtn.addEventListener('click', () => {
       
        let cart = JSON.parse(sessionStorage.getItem('cart') || '[]');
        cart.push(product);
        sessionStorage.setItem('cart', JSON.stringify(cart));
        
        if (typeof updateCartUI === 'function') updateCartUI();
        showToast('Added to cart', 'success');
    });

    buyBtn.addEventListener('click', () => {
        sessionStorage.setItem('orderItem', JSON.stringify(product));
        if (sessionStorage.getItem('loggedIn') === 'true') {
            window.location.href = 'checkout.html';
        } else {
            sessionStorage.setItem('afterLogin', 'checkout.html');
            showToast('Please login to continue', 'info', 900);
            setTimeout(() => window.location.href = 'login.html', 800);
        }
    });
});
