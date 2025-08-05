function ambilSatuProduk() {
  const produk = JSON.parse(localStorage.getItem('produkTerpilih'));
  const container = document.getElementById("data-product");

  if (!produk) {
    container.innerHTML = '<p class="text-red-500">Produk tidak ditemukan.</p>';
    return;
  }

  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="col-span-1">
        <img src="${produk.image}" alt="${produk.title}" class="w-full h-80 object-contain">
        <div class="grid grid-cols-3 gap-2 mt-4">
          <img src="${produk.image}" class="w-full h-24 object-contain border" />
          <img src="${produk.image}" class="w-full h-24 object-contain border" />
          <img src="${produk.image}" class="w-full h-24 object-contain border" />
        </div>
      </div>

      <div class="col-span-2 flex flex-col md:flex-row justify-between gap-6 py-4">
        <div class="flex-1">
          <h2 class="text-2xl font-semibold">${produk.title}</h2>
          <p class="text-gray-600 mt-2">Terjual 100+</p>
          <p class="text-2xl font-bold text-gray-800 mt-2">Rp ${produk.price.toLocaleString('id-ID')}</p>
          <ul class="list-disc ml-6 mt-2 text-gray-700">
            <li>Kondisi: Baru</li>
            <li>Min. Pemesanan: 1 Buah</li>
          </ul>
          <p class="mt-4 text-gray-700">${produk.description}</p>
        </div>

        <div class="w-full py-20 md:w-72 self-start">
          <div class="border p-4 rounded outline-gray-500 outline-1">
            <p class="font-semibold mb-2">Atur jumlah dan catatan</p>
            <div class="flex items-center justify-between mb-2">
              <button id="decrease-btn" class="bg-gray-200 px-2 py-1 rounded">-</button>
              <span id="quantity" class="px-4">1</span>
              <button id="increase-btn" class="bg-gray-200 px-2 py-1 rounded">+</button>
            </div>
            <p class="text-right mb-2">Subtotal: <strong id="subtotal">Rp ${produk.price.toLocaleString('id-ID')}</strong></p>
            <button onclick="tambahKeKeranjang()" class="w-full bg-blue-600 text-white py-2 rounded mb-2 block text-center">+ Keranjang</button>
            <a href="payment.html" class="w-full bg-gray-300 text-black py-2 rounded mb-2 block text-center">Beli Langsung</a>
            <a href="" class="w-full border bg-gray-300 text-gray-800 py-2 rounded block text-center">Chat</a>
          </div>
        </div>
      </div>
    </div>
  `;

  setupQuantityHandler(produk);
}

document.addEventListener("DOMContentLoaded", ambilSatuProduk);

let quantity = 1;

function setupQuantityHandler(produk) {
  document.getElementById("increase-btn").addEventListener("click", () => {
    quantity++;
    document.getElementById("quantity").textContent = quantity;
    updateSubtotal(produk);
  });

  document.getElementById("decrease-btn").addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      document.getElementById("quantity").textContent = quantity;
      updateSubtotal(produk);
    }
  });
}

function updateSubtotal(produk) {
  const subtotal = produk.price * quantity;
  document.getElementById("subtotal").textContent = "$ " + subtotal.toLocaleString("id-ID");
}

// Fungsi untuk tambah ke keranjang
function tambahKeKeranjang() {
  const produk = JSON.parse(localStorage.getItem('produkTerpilih'));
  if (!produk) return;

  let cartData = JSON.parse(localStorage.getItem('cartData')) || [];

  const existingIndex = cartData.findIndex(item => item.id === produk.id);
  if (existingIndex > -1) {
    cartData[existingIndex].quantity += quantity;
  } else {
    cartData.push({
      ...produk,
      quantity,
      selected: true
    });
  }

  localStorage.setItem('cartData', JSON.stringify(cartData));
  alert("Produk berhasil ditambahkan ke keranjang!");
}
