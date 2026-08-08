const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const message = document.getElementById("message");

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (data.success) {
            message.innerText =
                "Registration successful. Please login.";

            message.className = "success";

            setTimeout(() => {
                window.location.href = "/login";
            }, 1000);

        } else {
            message.innerText = data.message;
            message.className = "error";
        }

    } catch (error) {
        message.innerText = "Something went wrong";
        message.className = "error";
    }
});
