function login(e) {
  e.preventDefault();

  const role = document.getElementById("loginRole").value;
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // ADMIN LOGIN (Fixed)
  if (role === "admin") {
    const adminEmail = "admin@worldvista.com";
    const adminPassword = "admin123";

    if (email === adminEmail && password === adminPassword) {
      localStorage.setItem("role", "admin");
      localStorage.setItem("userEmail", email);
      window.location.href = "admin.html";
    } else {
      alert("Invalid Admin Credentials");
    }
  }

  // USER LOGIN (Any valid email + min 8 password)
  else {
    if (password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }

    localStorage.setItem("role", "user");
    localStorage.setItem("userEmail", email);
    window.location.href = "home.html";
  }
}
