import { saveContactsToStorage, getContactsFromStorage } from "../../common/storage/storage.js";
import { viewContacts } from "../../layout/nav/navController.js";

let FormContacto = () => {
    let formulario = document.createElement("form");
    formulario.className = "formulario-registro-contacto";

    let titulo = document.createElement("h3");
    titulo.textContent = "Nuevo Miembro";
    formulario.appendChild(titulo);
 
    let entradaNombre = document.createElement("input");
    entradaNombre.type = "text";
    entradaNombre.placeholder = "Escribe el nombre...";
    entradaNombre.className = "campo-contacto";
    formulario.appendChild(entradaNombre);

    let entradaCelular = document.createElement("input");
    entradaCelular.type = "text";
    entradaCelular.placeholder = "Número de contacto";
    entradaCelular.className = "campo-contacto";
    formulario.appendChild(entradaCelular);

    let botonEnviar = document.createElement("button");
    botonEnviar.type = "submit";
    botonEnviar.textContent = "Guardar en Directorio";
    botonEnviar.className = "btn-guardar-contacto";
    formulario.appendChild(botonEnviar);

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombreCompleto = entradaNombre.value.trim();
        const celular = entradaCelular.value.trim();

        if (!nombreCompleto || !celular) {
            alert("Los campos son obligatorios");
            return;
        }

        const listaDePersonas = getContactsFromStorage();
        listaDePersonas.push({ 
            nombreCompleto: nombreCompleto, 
            celular: celular 
        });

        saveContactsToStorage(listaDePersonas);

        entradaNombre.value = "";
        entradaCelular.value = "";

        viewContacts(); 
    });

    return formulario;
};

export { FormContacto };