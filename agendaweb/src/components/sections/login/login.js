let login = function () {
    let login = document.createElement("section");
    login.className = "login-container";

    let h3 = document.createElement("h3");
    h3.innerHTML = "Iniciar Sesión";

    let user = document.createElement("input");
    user.type = "text";
    user.placeholder = "Usuario";

    let password = document.createElement("input");
    password.type = "password";
    password.placeholder = "Contraseña";

    let button = document.createElement("button");
    button.innerHTML = "Ingresar";

    login.appendChild(h3);
    login.appendChild(user);
    login.appendChild(password);
    login.appendChild(button);

    return login;
};

export { login };
