const BACKEND_URL = "https://agrigore-backend.onrender.com";

async function loadProducts() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/products`);
    const data = await res.json();

    const container = document.getElementById("product-list");
    container.innerHTML = "";

    data.forEach(product => {
      const div = document.createElement("div");
      div.className = "product-card";
      div.innerHTML = `
        <h3>${product.name}</h3>
        <p>${product.description || "Healthy & Natural"}</p>
      `;
      container.appendChild(div);
    });

  } catch (err) {
    document.getElementById("product-list").innerHTML =
      "<p>Products will be available soon.</p>";
  }
}

loadProducts();
