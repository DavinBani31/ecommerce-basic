document.addEventListener('DOMContentLoaded', () => {
    const cartSummary = document.getElementById('summary-list');
    const subtotalElement = document.getElementById('summary-total');
  
    const checkoutData = JSON.parse(localStorage.getItem('checkoutData')) || [];
  
    if (!checkoutData.length) {
      cartSummary.innerHTML = '<p class="text-center text-gray-500">Tidak ada barang untuk dibayar.</p>';
      subtotalElement.textContent = 'Rp 0';
      return;
    }
  
    let subtotal = 0;
    cartSummary.innerHTML = '';
  
    checkoutData.forEach(item => {
      const itemContainer = document.createElement('div');
      itemContainer.className = 'flex justify-between items-center border-b pb-2';
  
      const itemInfo = document.createElement('div');
      itemInfo.className = 'text-gray-700';
      itemInfo.innerHTML = `<span class="font-medium">${item.quantity}x</span> ${item.title}`;
  
      const itemPrice = document.createElement('div');
      itemPrice.className = 'text-right font-semibold';
      itemPrice.textContent = 'Rp ' + (item.price * item.quantity).toLocaleString('id-ID');
  
      itemContainer.appendChild(itemInfo);
      itemContainer.appendChild(itemPrice);
      cartSummary.appendChild(itemContainer);
  
      subtotal += item.price * item.quantity;
    });
  
    subtotalElement.textContent = '$ ' + subtotal.toLocaleString('id-ID');
  });

  document.getElementById('confirm-payment').addEventListener('click', () => {
    alert('Pembayaran berhasil! Terima kasih telah belanja di BuyZle ✨');
    localStorage.removeItem('checkoutData');
    window.location.href = 'home.html'; // ganti ke halaman beranda bila perlu
  });
  