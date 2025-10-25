

const btn = document.getElementById("signin");

btn.addEventListener("click", () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const storedUser = JSON.parse(localStorage.getItem("userdata"));

  if (storedUser && storedUser.email === email && storedUser.password === password) {
    alert("Welcome");
  } else {
    alert("Invalid email or password");
  }
});
