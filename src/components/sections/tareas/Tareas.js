import { obtenerTareas, guardarTareas } from "../../common/storage/storage.js";
import { itemTarea } from "../../common/itemTareas/ItemTares.js";
import { viewNewTarea } from "../../layout/nav/navController.js";
import { TareaEditor } from "../editarTarea/editarTares.js";
import { formularioTareas } from "../../sections/formularioTarea/FormTarea.js";

let tareas = () => {
    let bloquePrincipal = document.createElement("section");
    bloquePrincipal.className = "seccion-listado";

    let cabecera = document.createElement("h2");
    cabecera.textContent = "Mis Pendientes";

    const datosMemoria = obtenerTareas();

    const dibujarLista = () => {
        bloquePrincipal.innerHTML = "";
        bloquePrincipal.appendChild(cabecera);

        if (datosMemoria.length === 0) {
            let mensaje = document.createElement("p");
            mensaje.textContent = "No hay tareas registradas.";
            mensaje.style.padding = "20px";
            bloquePrincipal.appendChild(mensaje);
            return;
        }

        datosMemoria.forEach((item, posicion) => {
            const { div, btnEditar, btnEliminar } = itemTarea( 
                item.nivel,     
                item.titulo,  
                item.nota,     
                item.completado  
            );

            bloquePrincipal.appendChild(div);
            btnEliminar.onclick = () => {
                if (confirm("¿Estás seguro de eliminar esta tarea?")) {
                    datosMemoria.splice(posicion, 1);
                    guardarTareas(datosMemoria);
                    viewNewTarea();
                }
            };

            btnEditar.onclick = () => {
                let formEdicion = formularioTareas();
                const inputs = formEdicion.querySelectorAll("input");
                const selects = formEdicion.querySelectorAll("select");
                const boton = formEdicion.querySelector("button");
                selects[0].value = item.nivel;
                inputs[0].value = item.titulo;
                inputs[1].value = item.nota;
                selects[1].value = String(item.completado); 
                
                boton.textContent = "Guardar Cambios";
                const editor = new TareaEditor(datosMemoria, () => {
                    guardarTareas(datosMemoria);
                    viewNewTarea(); 
                });
                editor.procesarCambio(posicion, formEdicion);
                bloquePrincipal.innerHTML = "";
                let tituloEdicion = document.createElement("h2");
                tituloEdicion.textContent = "Editando Actividad";
                bloquePrincipal.appendChild(tituloEdicion);
                bloquePrincipal.appendChild(formEdicion);
            };
        });
    };

    dibujarLista();
    return bloquePrincipal;
};

export { tareas };