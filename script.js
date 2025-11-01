const productsContainer = document.getElementById("products-container");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const resetBtn = document.getElementById("reset-btn");
const noResults = document.getElementById("no-results");
const year = document.getElementById("year");
const form = document.getElementById("interest-form");
const feedback = document.getElementById("form-feedback");
const detectBtn = document.getElementById("detect-location");
const productSelect = document.querySelector("select[name='product']");

year.textContent = new Date().getFullYear();

let products = [];

async function fetchProducts() {
  try {
    const res = await fetch("https://api.escuelajs.co/api/v1/products");
    const data = await res.json();
    products = data.slice(0, 8);
    displayProducts(products);
    populateSelect(products);
  } catch (err) {
    console.error("API error:", err);
  }
}

function displayProducts(list) {
  productsContainer.innerHTML = "";
  if (!list.length) {
    noResults.classList.remove("hidden");
    return;
  }
  noResults.classList.add("hidden");

  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-tile bg-white p-3 rounded-md text-center";
    div.innerHTML = `
      <img src="${p.images?.[0] || 'https://via.placeholder.com/200'}" alt="${p.title}" class="w-full h-40 object-contain mb-2">
      <h3 class="font-semibold text-sm">${p.title}</h3>
      <p class="text-indigo-600 font-medium">$${p.price}</p>
    `;
    productsContainer.appendChild(div);
  });
}

function searchProducts() {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.title.toLowerCase().includes(query));
  displayProducts(filtered);
}

function populateSelect(list) {
  list.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.title;
    opt.textContent = p.title;
    productSelect.appendChild(opt);
  });
}

searchBtn.addEventListener("click", searchProducts);
resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  displayProducts(products);
});

detectBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;
      alert(`Your Location:\nLat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`);
    }, () => alert("Location access denied."));
  } else {
    alert("Geolocation not supported.");
  }
});

form.addEventListener("submit", e => {
  e.preventDefault();
  feedback.classList.remove("hidden");
  setTimeout(() => {
    feedback.classList.add("hidden");
    form.reset();
  }, 3000);
});

fetchProducts();
