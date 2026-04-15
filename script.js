function agregarTarea() {
    let tareaInput = document.getElementById("tarea");
    let listaTareas = document.getElementById("lista");
    let textoTarea = tareaInput.value;

    if (textoTarea.trim() === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }

    // Crear el elemento de la lista
    let li = document.createElement("li");
    
    // Contenedor para el texto (para que no se borre al editar)
    let span = document.createElement("span");
    span.textContent = textoTarea;
    li.appendChild(span);

    // --- BOTÓN ELIMINAR ---
    let btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Borrar";
    btnEliminar.className = "btn-borrar";
    btnEliminar.onclick = function() {
        li.remove();
    };

    // --- BOTÓN ACTUALIZAR ---
    let btnActualizar = document.createElement("button");
    btnActualizar.textContent = "Actualizar";
    btnActualizar.className = "btn-update";
    btnActualizar.onclick = function() {
        let nuevoTexto = prompt("Edita tu tarea:", span.textContent);
        if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
            span.textContent = nuevoTexto;
        }
    };

    // Agregar botones al li
    li.appendChild(btnActualizar);
    li.appendChild(btnEliminar);

    // Añadir a la lista
    listaTareas.appendChild(li);

    // Limpiar input
    tareaInput.value = "";
}