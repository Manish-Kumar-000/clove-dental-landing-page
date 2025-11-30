// Generate new captcha number
function randomCaptcha() {
    return Math.floor(1000 + Math.random() * 9000);
}

document.getElementById("captchaValue").textContent = randomCaptcha();

// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("show-nav");
});
