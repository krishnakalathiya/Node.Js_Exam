const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (data.success) {
            localStorage.setItem("token", data.token);

            message.innerText = "Login successful";
            message.className = "success";

            setTimeout(() => {
                window.location.href = "/profile";
            }, 500);
        } else {
            message.innerText = data.message;
            message.className = "error";
        }

    } catch (error) {
        message.innerText = "Something went wrong";
        message.className = "error";
    }
});
