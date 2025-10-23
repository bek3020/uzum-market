const grid1 = document.getElementById("productGrid");

async function getProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();

    products.forEach((item) => {
      const card = document.createElement("div");
      card.className =
        "bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col items-center";

      card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="w-32 h-32 object-contain mb-4">
            <h2 class="text-sm font-semibold text-gray-700 text-center mb-2 line-clamp-2">${item.title}</h2>
            <p class="text-lg font-bold text-green-600">$${item.price}</p>
          `;

      grid.appendChild(card);
    });
  } catch (error) {
    console.error("Xatolik:", error);
  }
}

getProducts();
const grid = document.getElementById("productGrid");

async function getProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();

    products.forEach((item) => {
      const card = document.createElement("div");
      card.className =
        "bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col items-center";

      card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="w-32 h-32 object-contain mb-4">
            <h2 class="text-sm font-semibold text-gray-700 text-center mb-2 line-clamp-2">${item.title}</h2>
            <p class="text-lg font-bold text-green-600">$${item.price}</p>
          `;

      grid.appendChild(card);
    });
  } catch (error) {
    console.error("Xatolik:", error);
  }
}

getProducts();
