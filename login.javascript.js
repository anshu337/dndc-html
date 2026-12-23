const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");

    emailError.textContent = "";
    passwordError.textContent = "";

    let valid = true;

    // Email Validation
    if(email === ""){
        emailError.textContent = "Email is required";
        valid = false;
    }
    else{
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if(!email.match(emailPattern)){
            emailError.textContent = "Enter a valid email";
            valid = false;
        }
    }

    // Password Validation
    if(password === ""){
        passwordError.textContent = "Password is required";
        valid = false;
    }
    else if(password.length < 6){
        passwordError.textContent = "Password must be at least 6 characters";
        valid = false;
    }

    if(valid){
        alert("Login Successful!");

        // Redirect to another page
        // window.location.href = "dashboard.html";

        form.reset();
    }

});