const form = document.getElementById('mainForm');
const extraSection = document.getElementById('extra-section');
const captchaBox = document.getElementById('captchaCode');
const captchaInput = document.getElementById('captchaInput');

let isFirstSubmit = true;
let currentCaptcha = "";

// Function to generate a random 5-character string
function generateCaptcha() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let result = "";
    for (let i = 0; i < 5; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

form.addEventListener('submit', function(event) {
    // Stop the page from refreshing
    event.preventDefault();

    if (isFirstSubmit) {
        // Step 1: Reveal the extra fields and captcha
        currentCaptcha = generateCaptcha();
        captchaBox.textContent = currentCaptcha;
        
        extraSection.classList.remove('hidden');
        captchaInput.setAttribute('required', 'true');
        
        isFirstSubmit = false;
    } else {
        // Step 2: Validate the captcha
        const userValue = captchaInput.value.trim().toUpperCase();

        if (userValue === currentCaptcha) {
            alert("Submitted successfully");
            // Logic to clear form or proceed further could go here
        } else {
            alert("Invalid captcha");
            // Refresh captcha on failure for security
            currentCaptcha = generateCaptcha();
            captchaBox.textContent = currentCaptcha;
            captchaInput.value = "";
        }
    }
});