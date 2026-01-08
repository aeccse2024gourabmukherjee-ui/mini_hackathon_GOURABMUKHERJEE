function login() {
  const email = document.getElementById("email").value;
  localStorage.setItem("user", email);
  window.location.href = "dashboard.html";
}

function register() {
  alert("Registered successfully!");
  window.location.href = "index.html";
}