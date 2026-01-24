import { obtenerTareas, guardarTareas } from "../../common/storage/storage.js";
import { viewNewTarea } from "../../layout/nav/navController.js";

let formularioTareas = () => {
    let formulario = document.createElement("form");
    formulario.className = "formulario-gestion";

    let selectorPrioridad = document.createElement("select");
    selectorPrioridad.className = "campo-entrada";
    selectorPrioridad.add(new Option("Prioridad: Normal", "normal"));
    selectorPrioridad.add(new Option("Prioridad: Alta", "alta"));
    formulario.appendChild(selectorPrioridad);

    let cajaTitulo = document.createElement("input");
    cajaTitulo.type = "text";
    cajaTitulo.placeholder = "Nombre de la actividad";
    cajaTitulo.className = "campo-entrada";
    formulario.appendChild(cajaTitulo);

    let cajaInfo = document.createElement("input");
    cajaInfo.placeholder = "Notas o detalles";
    cajaInfo.className = "campo-entrada";
    formulario.appendChild(cajaInfo);

    let selectorEstado = document.createElement("select");
    selectorEstado.className = "campo-entrada";
    selectorEstado.add(new Option("Estado: Pendiente", "false"));
    selectorEstado.add(new Option("Estado: Finalizado", "true"));
    formulario.appendChild(selectorEstado);

    let botonGuardar = document.createElement("button");
    botonGuardar.type = "submit";
    botonGuardar.textContent = "Registrar Tarea";
    botonGuardar.className = "boton-primario";
    formulario.appendChild(botonGuardar);

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const registro = {
            nivel: selectorPrioridad.value,
            titulo: cajaTitulo.value.trim(),
            nota: cajaInfo.value.trim(),
            completado: selectorEstado.value === "true"
        };

        if (!registro.titulo) {
            alert("El título es obligatorio");
            return;
        }

        const listado = obtenerTareas();
        listado.push(registro);
        guardarTareas(listado);
        viewNewTarea();
    });

    return formulario;
};

export { formularioTareas };
