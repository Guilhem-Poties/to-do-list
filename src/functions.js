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

export {
    show_tasks, check_task,
};