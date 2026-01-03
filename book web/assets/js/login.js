document.getElementById("loginForm").addEventListener("submit", function(e) {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email.match(/^[a-zA-Z0-9._%+-]+@limu\.edu\.ly$/)) {
        alert("Email must be yourname@limu.edu.ly");
        e.preventDefault();
        return;
    }
    window.location.href = "index.html";

    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        e.preventDefault();
        return;
    }

    alert("Login successful!");
});
