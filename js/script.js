function signUp() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if (name && email && password) {
    const user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Account created successfully!");
    window.location.href = "index.html";
  } else {
    alert("Please fill in all fields.");
  }
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (
    storedUser &&
    storedUser.email === email &&
    storedUser.password === password
  ) {
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "welcome.html";
  } else {
    alert("Invalid email or password.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("welcome.html")) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const user = JSON.parse(localStorage.getItem("user"));

    if (isLoggedIn === "true" && user) {
      document.getElementById(
        "welcomeMessage"
      ).innerText = `Welcome ${user.name}`;
    } else {
      window.location.href = "index.html";
    }
  }
});

// Logout Function
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}
