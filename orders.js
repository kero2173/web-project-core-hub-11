if(requireLogin()){
  const user = getCurrentUser();
  fetch(`${API_URL}/orders?userEmail=${encodeURIComponent(user.email)}&_sort=createdAt&_order=desc`)
    .then(res => { if(!res.ok) throw Error("Request failed"); return res.json(); })
    .then(displayOrders)
    .catch(err => {
      console.log(err);
      backendErrorMessage("orders");
    });
}
/*
هنا بنخلي الايميل مربوط بالاوردر يعني كل ايميل ليه الاوردر بتاعه 
then يعني لما يجي الرد حط الرد دا في ملف الجيسون
*/

function displayOrders(orders){
  const container = $("orders");
  if(orders.length == 0){
    container.innerHTML = `<p class="empty">No orders yet.</p>`;
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-card fade-in">
      <h3>Order #${escapeHTML(order.id)}</h3>
      <p>Status: <strong>${escapeHTML(order.status)}</strong></p>
      <p>Date: ${new Date(order.createdAt).toLocaleString()}</p>
      <ul>
        ${order.items.map(item => `<li>${escapeHTML(item.name)} × ${item.qty} = ${formatPrice(item.subtotal)}</li>`).join("")}
      </ul>
      <p class="price">Total: ${formatPrice(order.total)}</p>
    </div>
  `).join("");
}
/* ماب هنا هتلف علي كل الاوردارات 
Unordered List
*/
