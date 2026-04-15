// Función para agregar una nueva tarea a la lista
function agregarTarea() {
    // Obtenemos el valor del input y el elemento de la lista (ul)
    let tareaInput = document.getElementById("tarea");
    let listaTareas = document.getElementById("lista");
    let textoTarea = tareaInput.value;

    // Validamos que el campo no esté vacío
    if (textoTarea.trim() === "") {
        alert("Por favor, escribe una tarea.");
        return;
    }

    // Creamos el elemento de la lista (li) [cite: 41]
    let li = document.createElement("li");
    li.textContent = textoTarea;

    // Agregamos la funcionalidad para eliminar la tarea al hacer clic [cite: 38, 41]
    li.onclick = function() {
        this.remove(); // [cite: 41]
    };

    // Añadimos el nuevo elemento a la lista en el HTML
    listaTareas.appendChild(li);

    // Limpiamos el input para la siguiente tarea
    tareaInput.value = "";
}