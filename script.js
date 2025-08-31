const form = document.getElementById("form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const repassword = document.getElementById("repassword");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  checkInputs();
});

function checkInputs() {
  if (username.value.trim() === "") {
    setError(username, "Username cannot be left blank");
  } else if (username.value.trim().length < 3) {
    setError(username, "Username must be at least 3 characters");
  } else if (username.value.trim().length > 15) {
    setError(username, "Username can be up to 15 characters");
  } else {
    setSuccess(username);
  }

  if (email.value.trim() === "") {
    setError(email, "Email cannot be left blank");
  } else if (!isValidEmail(email.value.trim())) {
    setError(email, "Please enter a valid email address");
  } else {
    setSuccess(email);
  }

  if (phone.value.trim() === "") {
    setError(phone, "Do not leave your phone number blank.");
  } else if (phone.value.trim().length < 10) {
    setError(phone, "Phone number must be at least 10 characters");
  } else if (phone.value.trim().length > 10) {
    setError(phone, "The phone number can be up to 10 characters.");
  } else {
    setSuccess(phone);
  }

  if (password.value.trim() === "") {
    setError(password, "Password cannot be left blank ");
  } else if (password.value.trim().length < 6) {
    setError(password, "Password must be at least 6 characters");
  } else if (password.value.trim().length > 20) {
    setError(password, "Password can be up to 20 characters");
  } else {
    setSuccess(password);
  }
  if (repassword.value.trim() === "") {
    setError(repassword, "Enter your password again");
  } else if (password.value.trim() !== repassword.value.trim()) {
    setError(repassword, "Passwords do not match");
  } else {
    setSuccess(repassword);
  }
}

function setError(input, message) {
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");

  const div = input.nextElementSibling;
  div.className = "invalid-feedback";
  div.innerText = message;
}

function setSuccess(input) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");

  const div = input.nextElementSibling;
  div.className = "valid-feedback";
  div.innerText = "Looks Great!";
}

function isValidEmail(email) {
  return /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@(([^<>()[\]\\.,;:\s@"]+\.)+[^<>()[\]\\.,;:\s@"]{2,})$/i.test(
    email
  );
}
