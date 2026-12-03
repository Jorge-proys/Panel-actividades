const lista = document.querySelector("#lista-tareas");

const tareas = [
  { titulo: "Comprar café", prioridad: "alta", estado: "pendiente" },
  { titulo: "Leer", prioridad: "baja", estado: "completada" },
];

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (const tarea of tareas) {
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    lista.append(li);
  }
}

renderTareas();