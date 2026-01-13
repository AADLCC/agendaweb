let ItemContacto = (imgContacto, nombre, telefono) => {
    let div = document.createElement("div");
    div.className = "item-contacto";

    let etiquetaImg = document.createElement("img");
    etiquetaImg.src = `./assets/icons/${imgContacto}`;
    etiquetaImg.alt = nombre;

    let info = document.createElement("div");
    info.className = "contacto-info";

    let etiquetaNombre = document.createElement("p");
    etiquetaNombre.className = "contacto-nombre";
    etiquetaNombre.textContent = nombre;

    let etiquetaTelefono = document.createElement("p");
    etiquetaTelefono.className = "contacto-telefono";
    etiquetaTelefono.textContent = telefono;

    info.appendChild(etiquetaNombre);
    info.appendChild(etiquetaTelefono);

    div.appendChild(etiquetaImg);
    div.appendChild(info);

    return div;
};

export { ItemContacto };
