const API_URL = "http://localhost:3000";

function $(id){
  return document.getElementById(id);
}


function escapeHTML(value){
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
/*
للحماية
escapeHTML بتنضف النص قبل ما نعرضه في الصفحة
*/

function formatPrice(price){
  return Number(price || 0).toLocaleString("en-EG") + " EGP";
}
/*
عشان تضبط السعر اللي بيظهر 
*/
function getCurrentUser(){
  try{
    return JSON.parse(localStorage.getItem("currentUser"));
  }catch{
    return null;
  }
}
/*
دي عشان تجيب الuser اللي جوه الموقع 
*/ 

function setCurrentUser(user){
  localStorage.setItem("user", user.email);
  localStorage.setItem("currentUser", JSON.stringify(user));
}
/*
دي عشان تخزن اليوزر
*/ 
function clearCurrentUser(){
  localStorage.removeItem("user");
  localStorage.removeItem("currentUser");
}
/*
دي عشان  logout
*/ 
function getCart(){
  return JSON.parse(localStorage.getItem("cart")) || [];
}
/*
بتجيب الحاجات اللي جوه العربيه 
*/

function saveCart(cart){
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}
/*
دي بتحفظ الحاجات جوه العربيه و تحدثها 
*/
function updateCartCount(){
  const count = getCart().reduce((sum, item) => sum + item.qty, 0);
  const el = $("cartCount");
  if(el) el.innerText = count ? `(${count})` : "";
}
/*
.reduce(...)
دي عشان تجمع كل الحاجات اللي في العربيه 
*/

function backendErrorMessage(targetId){
  const message = "Backend is not running";
  if(targetId && $(targetId)) $(targetId).innerHTML = `<p class="error">${message}</p>`;
  return message;
}

