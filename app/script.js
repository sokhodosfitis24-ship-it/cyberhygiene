
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

const STORAGE_KEY = "users";
const MIN_PASSWORD_LENGTH = 8;

if (form && message) {
    form.addEventListener("submit", handleRegistration);
}

function handleRegistration(event) {
    event.preventDefault();

    const userData = getFormData();
    const validationError = validateUserData(userData);

    if (validationError) {
        showMessage(validationError, "error");
        return;
    }

    try {
        const users = getUsers();

        if (isEmailRegistered(users, userData.email)) {
            showMessage(
                "Користувач із такою поштою вже існує.",
                "error"
            );
            return;
        }

        users.push({ email: userData.email });
        saveUsers(users);

        clearRegistrationForm();
        showMessage("Реєстрація успішна!", "success");

    } catch (error) {
        showMessage(
            "Не вдалося зберегти дані. Спробуйте ще раз.",
            "error"
        );
        console.error("Registration error:", error);
    }
}

function getFormData() {
    return {
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
        confirmPassword:
            document.getElementById("confirmPassword").value
    };
}

function validateUserData(userData) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(userData.email)) {
        return "Введіть коректну електронну пошту.";
    }

    if (userData.password.length < MIN_PASSWORD_LENGTH) {
        return "Пароль повинен містити мінімум 8 символів.";
    }

    if (userData.password !== userData.confirmPassword) {
        return "Паролі не збігаються.";
    }

    return null;
}

function getUsers() {
    const storedUsers = localStorage.getItem(STORAGE_KEY);

    if (!storedUsers) {
        return [];
    }

    const users = JSON.parse(storedUsers);

    if (
        !Array.isArray(users) ||
        !users.every(user =>
            user &&
            typeof user.email === "string"
        )
    ) {
        throw new Error("Некоректний формат даних користувачів.");
    }

    return users;
}

function saveUsers(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function isEmailRegistered(users, email) {
    return users.some(
        user => user.email.toLowerCase() === email.toLowerCase()
    );
}

function clearRegistrationForm() {
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput =
        document.getElementById("confirmPassword");

    if (emailInput) {
        emailInput.value = "";
    }

    if (passwordInput) {
        passwordInput.value = "";
    }

    if (confirmPasswordInput) {
        confirmPasswordInput.value = "";
    }
}

function showMessage(text, type) {
    if (!message) {
        return;
    }

    message.textContent = text;
    message.style.color = type === "success" ? "green" : "red";
}
