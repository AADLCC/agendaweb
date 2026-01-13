import { ItemContacto } from "../../IntemContacto/IntemContacto.js";

let Contactos = () => {
    let sectionContactos = document.createElement("section");
    sectionContactos.className = "contactos";

    let h2 = document.createElement("h2");
    h2.textContent = "Contactos";

    let list = document.createElement("div");
    list.className = "contactos-list";

    list.appendChild(ItemContacto("user.svg", "Angel de la Cruz", "37022093"));
    list.appendChild(ItemContacto("user.svg", "Angel de la Cruz", "37022093"));
    list.appendChild(ItemContacto("user.svg", "Angel de la Cruz", "37022093"));
    list.appendChild(ItemContacto("user.svg", "Angel de la Cruz", "37022093"));

    sectionContactos.appendChild(h2);
    sectionContactos.appendChild(list);

    return sectionContactos;
};

export { Contactos };
