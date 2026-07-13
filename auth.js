let isLogin = true;

function toggle(){
  isLogin = !isLogin;
  $("formTitle").innerText = isLogin ? "Login" : "Register";
  $("submitBtn").innerText = isLogin ? "Login" : "Create Account";
  $("switchText").innerText = isLogin ? "No account? Register" : "Already have an account? Login";
}

function validEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function submitForm(){
  const email = $("email").value.trim().toLowerCase();
  const password = $("password").value.trim();

  if(!validEmail(email)){
    alert("Enter a valid email");
    return;
  }

  if(password.length < 6){
    alert("Password must be at least 6 characters");
    return;
  }

  isLogin ? login(email, password) : register(email, password);
}

function login(email, password){
  fetch(`${API_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`)
    .then(res => res.json())
    .then(users => {
      if(users.length === 0){
        alert("Invalid login ❌");
        return;
      }
      setCurrentUser(users[0]);
      window.location.href = "index.html";
    })
    .catch(err => {
      console.log(err);
      alert(backendErrorMessage());
    });
}

function register(email, password){
  fetch(`${API_URL}/users?email=${encodeURIComponent(email)}`)
    .then(res => res.json())
    .then(users => {
      if(users.length > 0){
        alert("User already exists ❌");
        return null;
      }
      return fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({ email, password, createdAt: new Date().toISOString() })
      });
    })
    .then(res => res ? res.json() : null)
    .then(user => {
      if(!user) return;
      alert("Registered successfully ✅ Login now");
      if(!isLogin) toggle();
    })
    .catch(err => {
      console.log(err);
      alert(backendErrorMessage());
    });
}
