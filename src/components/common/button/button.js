let Button = (texto, identificador, icono, accion) => {
    let botonRaiz = document.createElement("button");
    botonRaiz.className = "control-navegacion"; 
    botonRaiz.id = identificador;
    let contenedorIcono = document.createElement("span");
    contenedorIcono.className = "icono-contenedor";

    let imagen = document.createElement("img");
    imagen.src = `./assets/icons/${icono}`;
    contenedorIcono.appendChild(imagen);
    
    let etiquetaTexto = document.createElement("span");
    etiquetaTexto.className = "texto-boton";
    etiquetaTexto.textContent = texto;
    botonRaiz.appendChild(contenedorIcono);
    botonRaiz.appendChild(etiquetaTexto);

    botonRaiz.addEventListener("click", () => {
        accion();
        console.log("Navegación ejecutada");
    });

    return botonRaiz;
}

export { Button };