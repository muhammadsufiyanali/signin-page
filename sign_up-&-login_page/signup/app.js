const btn = document.getElementById("signup");

btn.addEventListener("click", () => {

    const name = document.getElementById("name").value ;
    const date = document.getElementById("date").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

   const user = {
    name: name,
    date: date,
    email: email,
    password: password,
   };

  localStorage.setItem("userdata", JSON.stringify(user));

  alert("sign up successful")
})
