const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Введіть коректну електронну пошту.", "error");
        return;
    }

    if (password.length < 8) {
        showMessage("Пароль повинен містити мінімум 8 символів.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Паролі не збігаються.", "error");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const userExists = users.some(
        user => user.email.toLowerCase() === email.toLowerCase()
    );

    if (userExists) {
        showMessage("Користувач із такою поштою вже існує.", "error");
        return;
    }

    users.push({ email: email });
    localStorage.setItem("users", JSON.stringify(users));

    showMessage("Реєстрація успішна!", "success");
    form.reset();
});

function showMessage(text, type) {
    message.textContent = text;
    message.style.color = type === "success" ? "green" : "red";
}
