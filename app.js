function cargarTareas(){
    fetch('http://localhost:3000/tareas')
    .then(res => res.json())
    .then(tareas => {
        const lista = document.getElementById("listaTareas");
        lista.innerHTML = '';
        tareas.forEach(tarea => {
            const li = document.createElement('li');
            li.textContent = tarea.titulo;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = tarea.completada;
            checkbox.addEventListener('change', () => {
                fetch(`http://localhost:3000/tareas/${tarea.id}`, {
                method: 'PUT',
                headers: { 'Content-Type':
                'application/json' },
                body: JSON.stringify({titulo: tarea.titulo, completada : checkbox.checked})
                })
                .then(res => res.json())
                .then(tarea => {
                cargarTareas();
                })
            })

            const button = document.createElement('button');
            button.textContent = 'Eliminar';
            button.addEventListener('click', () => {
                fetch(`http://localhost:3000/tareas/${tarea.id}`, {
                    method: 'DELETE',
                    headers: {'Content-Type':
                        'application/json' }
                })
                .then(res => res.json())
                .then(tarea => {
                    cargarTareas();
                })
            })

            const div = document.createElement('div');

            lista.appendChild(div);
            div.appendChild(li);
            div.appendChild(checkbox);
            div.appendChild(button);
        })
    });
}

document.getElementById('subida').addEventListener('click', () => {
    const titulo = document.getElementById('titulo').value;
    
    fetch('http://localhost:3000/tareas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ titulo: titulo })
    })
    .then(res => res.json())
    .then(tarea => {
        cargarTareas();
    });
});

cargarTareas();
