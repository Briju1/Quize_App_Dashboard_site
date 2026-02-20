let isLogin = true;

function toggleForm() {
  const title = document.getElementById("form-title");
  const button = document.querySelector("button");
  const toggleText = document.querySelector(".toggle-text");

  if (isLogin) {
    title.innerText = "Sign Up";
    button.innerText = "Create Account";
    toggleText.innerHTML = 'Already have an account? <span onclick="toggleForm()">Login</span>';
  } else {
    title.innerText = "Login";
    button.innerText = "Login";
    toggleText.innerHTML = 'Don\'t have an account? <span onclick="toggleForm()">Sign Up</span>';
  }

  isLogin = !isLogin;
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username && password) {
    localStorage.setItem("user", username);
    window.location.href = "index.html"; // Go to dashboard
  } else {
    alert("Please fill all fields");
  }
}
