document.getElementById('login-btn').addEventListener('click', function() {
    // Shob element gulo ke dhorlam
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmpassword');
    const error = document.getElementById('error');

    // 1. Password 8 character er kom kina check
    if (password.value.length < 8) {
        error.innerText = "Password must be at least 8 characters!";
        error.style.display = "block";
        error.style.color = "yellow";
        password.style.border = "2px solid red";
    } 
    // 2. Duita password mile kina check
    else if (password.value !== confirmPassword.value) {
        error.innerText = "Passwords do not match!";
        error.style.display = "block";
        error.style.color = "orange";
        confirmPassword.style.border = "2px solid red";
    } 
    // 3. Shob thik thakle
    else {
        error.style.display = "none";
        password.style.border = "2px solid green";
        confirmPassword.style.border = "2px solid green";
        alert("Login Successful! 🎉");
    }
});