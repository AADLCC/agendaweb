import { Button } from "./components/common/button/Button.js";
import { Contactos } from "./components/sections/contactos/contactos.js";

let app = document.getElementById("app");
 
let nav = document.getElementById("nav");
nav.appendChild(Button(
    "Agenda",
    "agenda",
    "user.svg",
    function () {
        container.innerHTML = **;
        container.appendChild(Contactos());

    }

));
nav.appendChild(Button(
    "+",
    "plus",
    "plus.svg"
    function () {
        container.innerHTML = **;
        container.appendChild(Contactos());
    }

));
nav.appendChild(Button("ToDoList", "todoList", "agenda.svg"));
nav.appendChild(Button("Crear Tarea", "plus", "plus.svg"));
 
let container =document.getElementById("container");
 
container.innerHTML = **;
container.appendChild(Contactos());

//container.appendChild(NewContactForms());

