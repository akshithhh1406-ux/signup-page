function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("Please enter both email and password!");
    return;
  }
  alert(`Welcome back, ${email}!`);
}

function signup() {
  const name = document.getElementById("fullName").value;
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const contact = document.getElementById("contact").value;

  if (!name || !username || !password || !confirm || !contact) {
    alert("Please fill all fields!");
    return;
  }
  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }
  alert("Signup successful!");
  window.location.href = "index.html";
}

function sendReset() {
  const contact = document.getElementById("resetContact").value;
  if (!contact) {
    alert("Please enter your email or phone!");
    return;
  }
  alert(`OTP sent to ${contact}`);
}

function confirmReset() {
  const otp = document.getElementById("resetOTP").value;
  const newPass = document.getElementById("newPassword").value;
  const confirmPass = document.getElementById("confirmNewPassword").value;

  if (!otp || !newPass || !confirmPass) {
    alert("Please fill all fields!");
    return;
  }
  if (newPass !== confirmPass) {
    alert("Passwords do not match!");
    return;
  }
  alert("Password reset successful!");
  window.location.href = "index.html";
}
