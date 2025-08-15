export const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

export const loadTasks = () => {
  return JSON.parse(localStorage.getItem("tasks")) || [];
};

export const sortTasks = (tasks, type, order = "asc") => {
  const dir = order === "desc" ? -1 : 1;

  return [...tasks].sort((a, b) => {
    let va = a?.[type];
    let vb = b?.[type];

    // placer les valeurs vides à la fin
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;

    // tri date
    if (type === "date") {
      // Si tes dates sont en ISO "YYYY-MM-DD", le tri string marche aussi,
      // mais on parse pour être safe.
      const ta = Date.parse(va);
      const tb = Date.parse(vb);
      return (ta - tb) * dir;
    }

    // tri chaînes
    return va
      .toString()
      .localeCompare(vb.toString(), undefined, { sensitivity: "base", numeric: true }) * dir;
  });
};

export function showTasks(tasksValue) {
    const allTasks = document.querySelectorAll('.task');

    allTasks.forEach(task => {
        const isDone = task.classList.contains('done');
        const isTodo = task.classList.contains('to-do');

        let shouldShow = false;

        if (tasksValue === 'all') {
            shouldShow = true;
        } 
        else if (tasksValue === 'done' && isDone) {
            shouldShow = true;
        } 
        else if (tasksValue === 'to-do' && isTodo) {
            shouldShow = true;
        }

        if (shouldShow) {
            task.removeAttribute('hidden');
        } else {
            task.setAttribute('hidden', '');
        }
    });
}