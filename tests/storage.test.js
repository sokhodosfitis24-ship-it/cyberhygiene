
describe("CyberHygiene storage tests", () => {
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

  test("should_reject_registration_when_passwords_do_not_match", () => {
    // Arrange
    document.getElementById("email").value = "user@example.com";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Different123";

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    expect(document.getElementById("message").textContent)
      .toBe("Паролі не збігаються.");
    expect(localStorage.getItem("users")).toBeNull();
  });

  test("should_reject_duplicate_email_when_user_already_exists", () => {
    // Arrange
    localStorage.setItem(
      "users",
      JSON.stringify([{ email: "user@example.com" }])
    );

    document.getElementById("email").value = "USER@example.com";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Password123";

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    expect(document.getElementById("message").textContent)
      .toBe("Користувач із такою поштою вже існує.");
  });

  test("should_show_error_when_storage_contains_invalid_json", () => {
    // Arrange
    localStorage.setItem("users", "{invalid json");

    document.getElementById("email").value = "user@example.com";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Password123";

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    expect(document.getElementById("message").textContent)
      .toBe("Не вдалося зберегти дані. Спробуйте ще раз.");

    consoleError.mockRestore();
  });

  test("should_show_error_when_local_storage_is_unavailable", () => {
    // Arrange
    document.getElementById("email").value = "user@example.com";
    document.getElementById("password").value = "Password123";
    document.getElementById("confirmPassword").value = "Password123";

    jest.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    // Act
    document.getElementById("registrationForm").dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );

    // Assert
    expect(document.getElementById("message").textContent)
      .toBe("Не вдалося зберегти дані. Спробуйте ще раз.");

    jest.restoreAllMocks();
  });
});
