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

async function login(email,password){try{const res=await fetch('/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});const data=await res.json();if(!res.ok)throw Error(data.error);setCurrentUser(data);location.href='index.html'}catch(e){alert(e.message)}}
async function register(email,password){try{const res=await fetch('/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});const data=await res.json();if(!res.ok)throw Error(data.error);alert('Registered successfully. Login now');if(!isLogin)toggle()}catch(e){alert(e.message)}}
