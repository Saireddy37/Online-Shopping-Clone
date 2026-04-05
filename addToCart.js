document.addEventListener('DOMContentLoaded', () => {
  // Add to Cart button functionality
  document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = e.target.closest('[class*="card-Img"], .mobile-card');
      if (!card) return;
      const productName = card.getAttribute('data-name') || card.querySelector('p')?.textContent || 'Product';
      const productPrice = card.getAttribute('data-price') || card.querySelector('strong')?.textContent || '';
      
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push({ name: productName, price: productPrice });
      localStorage.setItem('cart', JSON.stringify(cart));
      alert(`${productName} has been added to your cart.`);
      updateCartDisplay();
    });
  });

  // Cart display elements
  const cartSection = document.getElementById('cart-section');
  const cartCount = document.getElementById('cart-count');
  const cartItemsDropdown = document.getElementById('cart-items-dropdown');
  const cartItemsList = document.getElementById('cart-items-list');

  // Function to update cart count and list
  function updateCartDisplay() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length > 0) {
      cartCount.style.display = 'inline-block';
      cartCount.textContent = cart.length;
    } else {
      cartCount.style.display = 'none';
    }

    // Clear current list
    cartItemsList.innerHTML = '';

    // Populate list with cart items
      cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.style.padding = '5px 0';
      li.style.borderBottom = '1px solid #ddd';
      li.style.display = 'flex';
      li.style.justifyContent = 'space-between';
      li.style.alignItems = 'center';

      const itemText = document.createElement('span');
      itemText.textContent = `${item.name} (${item.size}, Qty: ${item.quantity}) - ${item.price}`;

      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Remove';
      removeBtn.style.backgroundColor = '#ff4d4d';
      removeBtn.style.color = 'white';
      removeBtn.style.border = 'none';
      removeBtn.style.borderRadius = '4px';
      removeBtn.style.padding = '2px 6px';
      removeBtn.style.cursor = 'pointer';
      removeBtn.style.fontSize = '12px';

      removeBtn.addEventListener('click', () => {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
      });

      li.appendChild(itemText);
      li.appendChild(removeBtn);
      cartItemsList.appendChild(li);
    });
  }

  // Initial update on page load
  updateCartDisplay();

  // Toggle cart items dropdown on cart click - NO LOGIN CHECK
  cartSection.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent any default behavior
    e.stopPropagation(); // Prevent event bubbling
    
    // Simply toggle the cart dropdown without any redirects
    if (cartItemsDropdown.style.display === 'none' || !cartItemsDropdown.style.display) {
      cartItemsDropdown.style.display = 'block';
    } else {
      cartItemsDropdown.style.display = 'none';
    }
  });

  // Hide cart dropdown if clicked outside
  document.addEventListener('click', (event) => {
    if (!cartSection.contains(event.target)) {
      cartItemsDropdown.style.display = 'none';
    }
  });

  // Add event listener for checkout button to redirect to payment page
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      window.location.href = 'payment-delivery.html';
    });
  }
});
