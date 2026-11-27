let cart = getCart();
let productsData = [];

if(requireLogin()){
  fetch(`${API_URL}/products`)
    .then(res => { if(!res.ok) throw Error("Request failed"); return res.json(); })
    .then(data => {
      productsData = data;
      displayCart();
    })
    .catch(err => {
      console.log(err);
      backendErrorMessage("cartItems");
    });
}

function displayCart(){
  const container = $("cartItems");
  const totalElement = $("total");
  container.innerHTML = "";
  let total = 0;

  if(cart.length === 0){
    container.innerHTML = "<p class='empty'>Cart empty 🛒</p>";
    totalElement.innerText = "";
    return;
  }

  cart.forEach((item, i) => {
    const p = productsData.find(x => Number(x.id) === Number(item.id));
    if(!p) return;

    const sub = p.price * item.qty;
    total += sub;

    container.innerHTML += `
      <div class="card fade-in">
        <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}">
        <h3>${escapeHTML(p.name)}</h3>
        <p class="desc">${escapeHTML(p.desc)}</p>
        <p>${item.qty} × ${formatPrice(p.price)}</p>
        <button onclick="inc(${i})">+</button>
        <button onclick="dec(${i})">-</button>
        <button onclick="del(${i})">Delete</button>
        <p class="price">${formatPrice(sub)}</p>
      </div>
    `;
  });

  totalElement.innerText = "Total: " + formatPrice(total);
}

function inc(i){ cart[i].qty++; save(); }

function dec(i){
  if(cart[i].qty > 1) cart[i].qty--;
  else cart.splice(i, 1);
  save();
}

function del(i){ cart.splice(i, 1); save(); }

function save(){
  saveCart(cart);
  displayCart();
}

function checkout(){
  if(!requireLogin()) return;
  if(cart.length === 0){
    alert("Cart is empty");
    return;
  }

  const user = getCurrentUser();
  const items = cart.map(item => {
    const p = productsData.find(x => Number(x.id) === Number(item.id));
    return {
      productId: item.id,
      name: p ? p.name : "Unknown product",
      price: p ? p.price : 0,
      qty: item.qty,
      subtotal: p ? p.price * item.qty : 0
    };
  });

  const order = {
    userId: user.id,
    userEmail: user.email,
    items,
    total: items.reduce((sum, item) => sum + item.subtotal, 0),
    status: "pending",
    createdAt: new Date().toISOString()
  };

  fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  })
  .then(res => { if(!res.ok) throw Error("Request failed"); return res.json(); })
  .then(() => {
    alert("Order placed successfully ✅");
    cart = [];
    saveCart(cart);
    location.href = "orders.html";
  })
  .catch(err => {
    console.log(err);
    alert(backendErrorMessage());
  });
}
