const validCredentials = {
    username: "ikjot_singh",
    password: "harsheen"
};

function validateLogin(event) {
    // Prevent form submission
    if (event) {
        event.preventDefault();
    }
    
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    
    // Check if fields are not empty
    if (!username || !password) {
        alert("Please enter both username and password.");
        return false;
    }
    
    if (username === validCredentials.username && password === validCredentials.password) {
        alert("Login successful!");
        console.log("Redirecting to insta.html");
        window.location.href = "insta.html"; 
        return true;
    } else {
        alert("Invalid username or password. Please try again.");
        console.log("Login failed - credentials don't match");
        document.getElementById("password").value = "";
        return false;
    }
}


document.addEventListener("DOMContentLoaded", function() {
    // Handle form submission
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault(); // Always prevent default form submission
            validateLogin(event);
        });
    }
    
    // Handle button click
    const loginButton = document.getElementById("loginBtn");
    if (loginButton) {
        loginButton.addEventListener("click", function(event) {
            event.preventDefault(); // Prevent form submission
            validateLogin(event);
        });
    }
});