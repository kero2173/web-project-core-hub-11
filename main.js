function toLight(){
  document.body.classList.toggle("light");
  localStorage.setItem("theme", document.body.classList.contains("light") ? "light" : "dark");
}

window.addEventListener("DOMContentLoaded", () => {
  if(localStorage.getItem("theme") == "light") document.body.classList.add("light");
  renderNav();
  updateCartCount();
});
/*
هيستني لما الموقع يخلص تحميل و بعدها يشوف لو بتساوي لايت هيغير بقي و يحدث الحاجات اللي تحتها كدا كدا 
*/
function renderNav(){
  const nav = $("nav");
  if(!nav) return;

  const user = getCurrentUser();
  const userLabel = user ? `<span class="user-pill">${escapeHTML(user.email)}</span>` : `<a href="auth.html">Login</a>`;
  const authButton = user ? `<button onclick="logout()">Logout</button>` : "";
/*
لو في يوزر اعرض الايميل في سبان و لو مفيش اعرف التسجيل 
و لو فيه اعرضه الخروج 
 */
  nav.innerHTML = `
    <a href="index.html">Home</a>
    <a href="shop.html">Shop</a>
    <a href="cart.html">Cart <span id="cartCount"></span></a>
    <a href="orders.html">Orders</a>
    <a href="contact.html">Contact</a>
    ${userLabel}
    ${authButton}
    <button onclick="toLight()" title="Toggle theme">☀️</button>
  `;
  updateCartCount();
}


async function logout(){
  await fetch("/auth/logout",{method:"POST"}).catch(()=>{});
  clearCurrentUser();
  location.href = "index.html";
}

function requireLogin(){
  if(!getCurrentUser()){
    alert("Login first!");
    location.href = "auth.html";
    return false;
  }
  return true;
}
/*بترجع ترو عشان في يوزر جوه 
*/