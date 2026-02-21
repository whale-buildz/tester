const passwordInput = document.getElementById("password");
const toggleIcon = document.querySelector(".password__toggle");

toggleIcon.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";

  toggleIcon.classList.toggle("ph-eye");
  toggleIcon.classList.toggle("ph-eye-slash");
});
