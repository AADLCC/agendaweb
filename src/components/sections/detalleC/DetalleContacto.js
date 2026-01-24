class DetalleContacto {
    constructor(datosPersona) {
        this.datos = datosPersona;

        this.contenedor = document.createElement("div");
        this.contenedor.className = "perfil-detallado";

        const imagenPerfil = document.createElement("img");
        imagenPerfil.src = "./assets/icons/user.svg";
        imagenPerfil.className = "foto-perfil";

        const cajaTexto = document.createElement("div");
        cajaTexto.className = "info-perfil";

        const titulo = document.createElement("h2");
        titulo.textContent = "Información del Usuario";

        const campoNombre = document.createElement("p");
        campoNombre.innerHTML = `<span>Nombre:</span> ${this.datos.nombreCompleto}`;

        const campoCel = document.createElement("p");
        campoCel.innerHTML = `<span>Celular:</span> ${this.datos.celular}`;

        const botonRegresar = document.createElement("button");
        botonRegresar.textContent = "Volver al Listado";
        botonRegresar.className = "btn-retroceder";
        
        botonRegresar.onclick = () => {
            const contenedorApp = document.getElementById("container");
            contenedorApp.innerHTML = "";
            import("../contactos/contacto.js").then(m => {
                contenedorApp.appendChild(m.Contactos());
            });
        };

        cajaTexto.append(titulo, campoNombre, campoCel, botonRegresar);
        this.contenedor.append(imagenPerfil, cajaTexto);
    }

    obtenerElemento() {
        return this.contenedor;
    }
}

export { DetalleContacto };