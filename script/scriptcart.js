// scriptcart.js

const cartContainer = document.getElementById('cart-items');
const totalElement = document.getElementById('cart-total');
const selectAllCheckbox = document.getElementById('select-all');
const deleteButton = document.querySelector('button.text-red-500');
const cartCountLabel = document.querySelector('label span');

let cartData = [];

document.addEventListener('DOMContentLoaded', () => {
  loadCartFromStorage(); 
  setupSelectAllHandler();
  setupCheckoutHandler();
});

function saveCartToStorage() {
  localStorage.setItem('cartData', JSON.stringify(cartData));
  updateBadgeCount();
}

function loadCartFromStorage() {
  const savedCart = localStorage.getItem('cartData');
  if (savedCart) {
    cartData = JSON.parse(savedCart);
    renderCartItems();
    updateTotal();
    updateBadgeCount();
  } else {
    renderCartItems();
  }
}

function renderCartItems() {
  cartContainer.innerHTML = '';

  if (cartData.length === 0) {
    cartContainer.innerHTML = '<p class="text-center text-gray-500">Keranjang kosong.</p>';
    updateBadgeCount();
    updateTotal();
    return;
  }

  cartData.forEach((item, index) => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'flex border p-4 rounded-lg gap-4 items-center';

    itemDiv.innerHTML = `
      <input type="checkbox" class="select-item h-4 w-4" data-index="${index}" ${item.selected ? 'checked' : ''} />
      <img src="${item.image}" alt="${item.title}" class="w-20 h-20 object-contain" />
      <div class="flex-1">
        <h4 class="font-semibold text-sm line-clamp-1">${item.title}</h4>
        <p class="text-gray-600">${formatRupiah(item.price)}</p>
      </div>
      <div class="flex items-center gap-2 text-xl">
        <button class="text-gray-600 delete" data-index="${index}">🗑️</button>
      </div>
      <div class="flex items-center border rounded overflow-hidden">
        <button class="decrease px-2" data-index="${index}">-</button>
        <span class="px-2 quantity">${item.quantity}</span>
        <button class="increase px-2" data-index="${index}">+</button>
      </div>
    `;

    cartContainer.appendChild(itemDiv);
  });

  attachItemEventListeners();
  updateTotal();
  updateBadgeCount();
}

function attachItemEventListeners() {
  document.querySelectorAll('.increase').forEach(button => {
    button.addEventListener('click', e => {
      const index = e.target.dataset.index;
      cartData[index].quantity++;
      saveCartToStorage();
      renderCartItems();
    });
  });

  document.querySelectorAll('.decrease').forEach(button => {
    button.addEventListener('click', e => {
      const index = e.target.dataset.index;
      if (cartData[index].quantity > 1) {
        cartData[index].quantity--;
        saveCartToStorage();
        renderCartItems();
      }
    });
  });

  document.querySelectorAll('.delete').forEach(button => {
    button.addEventListener('click', e => {
      const index = e.target.dataset.index;
      cartData.splice(index, 1);
      saveCartToStorage();
      renderCartItems();
    });
  });

  document.querySelectorAll('.select-item').forEach(checkbox => {
    checkbox.addEventListener('change', e => {
      const index = e.target.dataset.index;
      cartData[index].selected = e.target.checked;
      saveCartToStorage();
      updateSelectAllCheckbox();
      updateTotal();
    });
  });
}

function setupSelectAllHandler() {
  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', () => {
      const checked = selectAllCheckbox.checked;
      cartData.forEach(item => item.selected = checked);
      saveCartToStorage();
      renderCartItems();
    });
  }

  if (deleteButton) {
    deleteButton.addEventListener('click', () => {
      if (confirm('Yakin ingin menghapus semua item di keranjang?')) {
        cartData = [];
        saveCartToStorage();
        renderCartItems();
      }
    });
  }
}

function updateSelectAllCheckbox() {
  if (selectAllCheckbox) {
    selectAllCheckbox.checked = cartData.length > 0 && cartData.every(item => item.selected);
  }
}

function updateTotal() {
  const total = cartData
    .filter(item => item.selected)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalElement.textContent = formatRupiah(total);
}

function updateBadgeCount() {
  if (cartCountLabel) {
    cartCountLabel.textContent = `Pilih semua (${cartData.length})`;
  }
}

function formatRupiah(amount) {
  return '$ ' + amount.toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).replace(/^Rp/, '').trim();
}

function setupCheckoutHandler() {
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const selectedItems = cartData.filter(item => item.selected);
      if (selectedItems.length === 0) {
        alert('Tidak ada item yang dipilih.');
        return;
      }

      // Simpan data checkout terpilih ke localStorage
      localStorage.setItem('checkoutData', JSON.stringify(selectedItems));

      // Pindah ke halaman payment
      window.location.href = 'payment.html';
    });
  }
}


renderCartItems();
