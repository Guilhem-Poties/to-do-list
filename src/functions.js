function show_tasks(tasks_value) {
    const allTasks = document.querySelectorAll('.task');

    console.log(tasks_value);

    allTasks.forEach(task => {
        const isDone = task.classList.contains('done');
        const isTodo = task.classList.contains('to-do');

        let shouldShow = false;

        if (tasks_value === 'all') {
            shouldShow = true;
        } 
        else if (tasks_value === 'done' && isDone) {
            shouldShow = true;
        } 
        else if (tasks_value === 'to-do' && isTodo) {
            shouldShow = true;
        }

        if (shouldShow) {
            task.removeAttribute('hidden');
        } else {
            task.setAttribute('hidden', '');
        }
    });
}

function check_task(task) {
    task.classList.toggle('done');
    task.classList.toggle('to-do');
    show_tasks(document.getElementById('select-type').value);
}

function loadTasks() {
    return JSON.parse(localStorage.getItem("tasks") || "{}");
}

// Sauvegarder toutes les tâches
function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Ajouter une tâche
function add_task(title, description, date, done = false) {
    const tasks = loadTasks(); // Charger les tâches existantes

    // Trouver le prochain ID disponible
    const nextId = Object.keys(tasks).length > 0 
        ? Math.max(...Object.keys(tasks).map(Number)) + 1 
        : 0;

    tasks[nextId] = {
        title,
        description,
        date,
        done
    };

    saveTasks(tasks); // Sauvegarder
    console.log(`Tâche ajoutée avec ID ${nextId}`);
}

function create_task(task, n_tasks) {
    localStorage.setItem(`${n_tasks}`, JSON.stringify(task));
    return n_tasks+1;
}

export {
    show_tasks, check_task, create_task, add_task, saveTasks
};