import { ItemContacto } from "../../IntemContacto/IntemContacto.js";

let Contactos = () => {
    let sectionContactos = document.createElement("section");
    sectionContactos.className = "contactos";

    let h2 = document.createElement("h2");
    h2.textContent = "Contactos";
    sectionContactos.appendChild(h2);

    let list = document.createElement("div");
    list.className = "contactos-list";

    ContactList.forEach((contact) => {
        sectionContactos.appendChild(ItemContacto("user.svg",
            contact.nombre, contact.telefono))
    });


    return sectionContactos;
};

export { Contactos };
