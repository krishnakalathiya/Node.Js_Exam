const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "/login";
}

async function getProfile() {

    try {

        const response = await fetch("/api/auth/profile", {
            method: "GET",

            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!data.success) {

            localStorage.removeItem("token");

            window.location.href = "/login";

            return;
        }

        document.getElementById("name").innerText =
            data.user.name;

        document.getElementById("email").innerText =
            data.user.email;

    } catch (error) {

        localStorage.removeItem("token");

        window.location.href = "/login";
    }
}


getProfile();


const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("token");

    window.location.href = "/login";
});