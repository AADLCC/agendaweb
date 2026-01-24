let ItemContacto = (rutaIcono, nombre, telefono) => {
    let fila = document.createElement("div");
    fila.className = "fila-contacto";

    let textoNombre = document.createElement("strong");
    textoNombre.textContent = nombre;

    let textoTelefono = document.createElement("span");
    textoTelefono.textContent = ` - Tel: ${telefono}`;

    let miniatura = document.createElement("img");
    miniatura.src = `./assets/icons/${rutaIcono}`;
    miniatura.className = "mini-icono";
    fila.appendChild(textoNombre);
    fila.appendChild(textoTelefono);
    fila.appendChild(miniatura);

    return fila;
}; 

export { ItemContacto };