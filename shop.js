let allProducts = [];

fetch(`${API_URL}/products`)
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    displayProducts(data);
  })
  .catch(err => {
    console.log(err);
    backendErrorMessage("products");
  });

function displayProducts(arr){
  const c = $("products");
  c.innerHTML = "";

  if(arr.length === 0){
    c.innerHTML = `<p class="empty">No products found</p>`;
    return;
  }

  arr.forEach(p => {
    c.innerHTML += `
      <div class="card fade-in">
        <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}">
        <h3>${escapeHTML(p.name)}</h3>
        <p class="desc">${escapeHTML(p.desc)}</p>
        <p class="price">${formatPrice(p.price)}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>`;
  });
}

$("search").addEventListener("input", function(){
  const val = this.value.toLowerCase();
  displayProducts(allProducts.filter(p =>
    p.name.toLowerCase().includes(val) || p.desc.toLowerCase().includes(val)
  ));
});

function sortProducts(type){
  const sorted = [...allProducts];
  if(type === "low") sorted.sort((a,b) => a.price - b.price);
  if(type === "high") sorted.sort((a,b) => b.price - a.price);
  displayProducts(sorted);
}

function addToCart(id){
  if(!getCurrentUser()){
    alert("Login first to add products to cart");
    location.href = "auth.html";
    return;
  }

  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if(item) item.qty++;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  alert("Added ✅");
}
