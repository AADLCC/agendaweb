let itemTarea = (prioridad, encabezado, detalle, estaTerminada) => {
    let tarjeta = document.createElement("article");
    tarjeta.className = "ficha-actividad";

    if (String(estaTerminada) === "true") {
        tarjeta.classList.add("estado-finalizado");
    }

    if (prioridad === "alta") {
        tarjeta.classList.add("es-importante");
    }

    let cuerpoInfo = document.createElement("div");
    cuerpoInfo.className = "cuerpo-info";

    let marcaPrioridad = document.createElement("span");
    marcaPrioridad.className = "etiqueta-prioridad";
    marcaPrioridad.textContent = prioridad === "alta" ? "IMPORTANTE" : "NORMAL";

    let tituloH3 = document.createElement("h3");
    tituloH3.textContent = encabezado;

    let parrafoDetalle = document.createElement("p");
    parrafoDetalle.textContent = detalle;

    cuerpoInfo.append(marcaPrioridad, tituloH3, parrafoDetalle);

    let panelControl = document.createElement("div");
    panelControl.className = "panel-control";

    let botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";
    botonEditar.className = "accion-editar";

    let botonBorrar = document.createElement("button");
    botonBorrar.textContent = "Borrar";
    botonBorrar.className = "accion-borrar";

    panelControl.append(botonEditar, botonBorrar);
    tarjeta.append(cuerpoInfo, panelControl);

    return { div: tarjeta, btnEditar: botonEditar, btnEliminar: botonBorrar };
};

export { itemTarea };