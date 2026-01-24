import { getContactsFromStorage } from "../../common/storage/storage.js";
import { ItemContacto } from "../../common/itemContacto/itemContacto.js";
import { DetalleContacto } from "../../sections/detalleC/DetalleContacto.js";

let Contactos = () => {
    let bloqueContactos = document.createElement("article");
    bloqueContactos.className = "contenedor-directorio";

    let encabezado = document.createElement("h2");
    encabezado.textContent = "Mi Directorio";
    bloqueContactos.appendChild(encabezado);

    const datosGuardados = getContactsFromStorage();

    datosGuardados.forEach((persona) => {
        const ficha = ItemContacto("user.svg", persona.nombreCompleto, persona.celular);

        ficha.addEventListener("click", () => {
            const vistaPrincipal = document.getElementById("container");
            vistaPrincipal.innerHTML = "";
            const fichaDetallada = new DetalleContacto(persona).obtenerElemento();
            vistaPrincipal.appendChild(fichaDetallada);
        });

        bloqueContactos.appendChild(ficha);
    });

    return bloqueContactos;
}

export { Contactos };