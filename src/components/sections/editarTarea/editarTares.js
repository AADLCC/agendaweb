function GestorEdicion(listado, refrescarPantalla) {
    this.listado = listado;
    this.refrescar = refrescarPantalla;

    this.procesarCambio = function(indice, formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault();    
            
            const inputs = formulario.querySelectorAll("input");
            const selects = formulario.querySelectorAll("select");
            const datosActualizados = {
                nivel: selects[0].value,    
                titulo: inputs[0].value.trim(), 
                nota: inputs[1].value.trim(),  
                completado: selects[1].value === "true" 
            };
            this.listado[indice] = datosActualizados;
            if (this.refrescar) this.refrescar();
        });
    };
}

export { GestorEdicion as TareaEditor };