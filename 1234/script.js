class AuthSystem {
  #users = []; 

  register(login, password) {
    if (this.#users.find(u => u.login === login)) {
      return { success: false, message: "Логин уже занят" };
    }

    
    this.#users.push({
      login: login,
      password: password,
      attempts: 0
    });

    return { success: true, message: "Регистрация успешна" };
  }

  login(inputLogin, inputPassword) {
    const user = this.#users.find(u => u.login === inputLogin);

    if (!user) {
      return { success: false, message: "Пользователь не найден" };
    }

    user.attempts++;

    if (user.attempts > 3) {
      return { success: false, message: "Доступ заблокирован (слишком много попыток)" };
    }

    if (user.password === inputPassword) {
      user.attempts = 0; 
      return { success: true, message: "Вход выполнен успешно" };
    } else {
      return {
        success: false,
        message: "Неверный пароль. Попытка ${user.attempts}/3"};
    }
  }

  getUsers() {
    return this.#users.map(u => u.login);
  }
}
const auth = new AuthSystem();

function register() {
  const loginInput = document.getElementById("regLogin").value.trim();
  const passwordInput = document.getElementById("regPassword").value;
  const result = document.getElementById("result");

  if (!loginInput || !passwordInput) {
    result.textContent = "Заполните все поля";
    result.style.color = "red";
    return;
  }

  const res = auth.register(loginInput, passwordInput);
  result.textContent = res.message;
  result.style.color = res.success ? "green" : "red";
}

function login() {
  const loginInput = document.getElementById("login").value.trim();
  const passwordInput = document.getElementById("password").value;
  const result = document.getElementById("result");

  if (!loginInput || !passwordInput) {
    result.textContent = "Заполните все поля";
    result.style.color = "red";
    return;
  }

  const res = auth.login(loginInput, passwordInput);
  result.textContent = res.message;
  result.style.color = res.success ? "green" : "red";
}