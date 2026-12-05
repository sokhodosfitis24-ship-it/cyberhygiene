
describe("CyberHygiene registration", () => {
  beforeEach(() => {
    localStorage.clear();

    document.body.innerHTML = `
      <form id="registrationForm">
        <input id="email">
        <input id="password">
        <input id="confirmPassword">
        <button type="submit">Register</button>
      </form>
      <div id="message"></div>
    `;

    jest.resetModules();
    require("../app/script.js");
  });

  test("should_register_user_when_data_is_valid", () => {
    // Arrange
    document.getElementById("email").value = "user@example.com";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Password123";

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    const users = JSON.parse(localStorage.getItem("users"));
    expect(users).toEqual([{ email: "user@example.com" }]);
  });

  test("should_reject_invalid_email_when_email_has_wrong_format", () => {
    // Arrange
    document.getElementById("email").value = "wrong-email";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Password123";

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    expect(document.getElementById("message").textContent)
      .toBe("Введіть коректну електронну пошту.");
  });

  test("should_reject_short_password_when_password_has_less_than_8_characters", () => {
    // Arrange
    document.getElementById("email").value = "user@example.com";
    document.getElementById("password").value = "1234567";
    document.getElementById("confirmPassword").value = "1234567";

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    expect(document.getElementById("message").textContent)
      .toBe("Пароль повинен містити мінімум 8 символів.");
  });
});

  test("should_trim_email_when_email_contains_surrounding_spaces", () => {
    // Arrange
    document.getElementById("email").value = "  user@example.com  ";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Password123";

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    const users = JSON.parse(localStorage.getItem("users"));
    expect(users[0].email).toBe("user@example.com");
  });

  test("should_reset_form_when_registration_is_successful", () => {
    // Arrange
    document.getElementById("email").value = "user@example.com";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Password123";

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    expect([
      document.getElementById("email").value,
      document.getElementById("password").value,
      document.getElementById("confirmPassword").value
    ]).toEqual(["", "", ""]);
  });
