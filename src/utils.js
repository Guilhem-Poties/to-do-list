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

    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;

    if (type === "date") {
      const ta = Date.parse(va);
      const tb = Date.parse(vb);
      return (ta - tb) * dir;
    }
    return va
      .toString()
      .localeCompare(vb.toString(), undefined, { sensitivity: "base", numeric: true }) * dir;
  });
};