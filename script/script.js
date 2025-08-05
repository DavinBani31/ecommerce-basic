async function ambilData() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    const container = document.getElementById("data-product");

    data.forEach((post) => {
      const postElement = document.createElement("div");
      postElement.classList.add(
        "bg-white", "p-4", "rounded", "shadow", "flex",
        "flex-col", "items-center", "justify-between",
        "transition", "hover:shadow-lg", "block"
      );

      postElement.innerHTML = `
        <img src="${post.image}" alt="${post.title}" class="w-56 h-48 object-contain mb-4">
        <h3 class="font-semibold max-w-2xl text-xl text-left">${post.title}</h3>
        <p class="text-sm text-gray-600 mb-1 text-left">${post.category}</p>
        <p class="text-gray-800 text-left font-medium mb-1">$ ${post.price.toLocaleString('id-ID')}</p>
        <p class="text-black text-lg mb-2">★★★★★</p>
        <div class="flex justify-start gap-2 mt-2">
          <button class="bg-blue-400 text-white px-4 py-1 rounded btn-detail">Detail</button>
        </div>
        <div <button class="bg-blue-400 text-white px-4 py-1 mt-5 rounded btn-cart">Add to Cart</button>
        </div>
      `;

      postElement.querySelector('.btn-detail').addEventListener('click', () => {
        localStorage.setItem('produkTerpilih', JSON.stringify(post));
        window.location.href = 'detail.html';
      });

      postElement.querySelector('.btn-cart').addEventListener('click', () => {
        localStorage.setItem('produkTerpilih', JSON.stringify(post));
        window.location.href = 'cart.html';
      });


      container.appendChild(postElement);
    });

  } catch (error) {
    console.log("Data Error:", error);
  }
}

ambilData();
