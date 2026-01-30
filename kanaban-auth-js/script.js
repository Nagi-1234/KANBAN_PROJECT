function signup() {
  let user = document.getElementById("su-user").value;
  let pass = document.getElementById("su-pass").value;

  if (!user || !pass) {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem(user, pass);
  alert("Signup successful");
}

function login() {
  let user = document.getElementById("li-user").value;
  let pass = document.getElementById("li-pass").value;

  let storedPass = localStorage.getItem(user);

  if (storedPass === pass) {
    localStorage.setItem("loggedUser", user);
    window.location.href = "kanban.html";
  } else {
    alert("Invalid login");
  }
}
