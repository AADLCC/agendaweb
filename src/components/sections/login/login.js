let login = function() {
    let seccionIngreso = document.createElement("section");
    seccionIngreso.className = "interfaz-login";  

    let tituloCabecera = document.createElement("h3");
    tituloCabecera.textContent = "Bienvenido de nuevo";

    let campoUsuario = document.createElement("input");
    campoUsuario.type = "text";
    campoUsuario.placeholder = "Nombre de usuario...";
    campoUsuario.className = "entrada-login";

    let campoClave = document.createElement("input");
    campoClave.type = "password";
    campoClave.placeholder = "Contraseña";
    campoClave.className = "entrada-login";

    let botonEntrar = document.createElement("button");
    botonEntrar.textContent = "Ingresar ahora";
    botonEntrar.className = "boton-acceso";
    
    botonEntrar.addEventListener("click", () => {
        if (campoUsuario.value.trim() !== "" && campoClave.value.trim() !== "") {
            window.location.href = './src/app.html';
        } else {
            alert("Por favor, rellene sus credenciales");
        }
    });

    seccionIngreso.append(tituloCabecera, campoUsuario, campoClave, botonEntrar);

    return seccionIngreso;
}

export { login };