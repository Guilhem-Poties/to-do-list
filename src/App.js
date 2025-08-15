import './App.css';
import { saveTasks, loadTasks, sortTasks } from './utils';
import { useEffect, useState } from 'react';

function App() {
  useEffect(() => {    
    saveTasks(tasks);

    localStorage.setItem('sortType', sortType);
    localStorage.setItem('sortOrder', sortOrder);

    localStorage.setItem('filterOption', filterOption);
  });


  const [tasks, setTasks] = useState(
    loadTasks()
  );

  // Ajouter une tâche
  const addTask = (title, description, date, done = false) => {
    setTasks(prev => [
      ...prev,
      { id: prev.length, 
        title: title,
        description: description, 
        date: date, 
        done:done }
    ]);
  };

  const toggleTask = (taskElement, taskId) => {
    const updatedTasks = tasks.map(t =>
      t.id === taskId ? { ...t, done: !t.done } : t
    );

    setTasks(updatedTasks);

    // gestion du DOM (si vraiment nécessaire)
    taskElement.classList.toggle('done');
    taskElement.classList.toggle('to-do');

    // showTasks(document.getElementById('select-type').value);
  };

  // Supprimer une tâche
  const removeTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  // ...dans ton composant (ex: function App() { ... })
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    // validation
    if (!title.trim() || !description.trim() || !dueDate) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    addTask(title, description, dueDate);

    // reset
    setTitle("");
    setDescription("");
    setDueDate("");
    setError("");
  };

  const [sortType, setSortType] = useState(
    localStorage.getItem("sortType") || "name"
  )
  const [sortOrder, setSortOrder] = useState(
    localStorage.getItem("sortOrder") || "desc"
  )

  const handleSort = (sortUpdate) => {
    let newSortType = sortType;
    let newSortOrder = sortOrder;

    if (sortUpdate === "type") {
      newSortType = sortType === "title" ? "date" : "title"; // pas "name" si tes clés sont title/date
      setSortType(newSortType);
    } 
    else if (sortUpdate === "order") {
      newSortOrder = sortOrder === "asc" ? "desc" : "asc";
      setSortOrder(newSortOrder);
    }

    const sortedTasks = sortTasks(loadTasks(), newSortType, newSortOrder);
    setTasks(sortedTasks);
  };

  const [filterOption, setFilterOption] = useState(
    localStorage.getItem("filterOption") || "all"
  )

  const filteredTask = (isTaskDone) => {
    if (filterOption === "all") return false;
    if (filterOption === "done") return !isTaskDone;
    if (filterOption === "to-do") return isTaskDone;
    return false;
  }

  return (
    <div className='App'>
      <header>
        <h1 id='title'>To-do List</h1>
      </header>

      <main>
        <section id="controls">
          <fieldset>
            <legend>Display Options</legend>

            <div id='sort'>
              <label htmlFor='sort-type'>Sort by:</label>
              <select id='sort-type' name='sort-type' value={sortType} onChange={() => handleSort("type")}>
                <option value='date'>Due date</option>
                <option value='title'>Name</option>
              </select>
              <button className='icon' id='task-order' value={sortOrder} onClick={() => handleSort("order")}>{sortOrder === "asc" ? "↑" : "↓"}</button>
            </div>

            <div id='filter'>
              <label htmlFor='filter-option'>Show:</label>
              <select id='filter-option' value={filterOption}  onChange={(event) => setFilterOption(event.target.value)}>
                <option value='all'>All</option>
                <option value='done'>Done</option>
                <option value='to-do'>To do</option>
              </select>
            </div>
          </fieldset>
        </section>

        <ul id='tasks'>
          {tasks.map((task) => (
            <li 
              key={task.id} 
              className={`task ${task.done ? "done" : "to-do"}`} 
              onClick={(event) => toggleTask(event.target, task.id)} 
              hidden={filteredTask(task.done)}
            >
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <time dateTime={task.date}>
                {new Date(task.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <input type="checkbox" className="task-toggle" checked={task.done}/>
            </li>
          ))}
        </ul>

        <section id="task-create">
          <h2>New Task</h2>
          <div id="task-form">
            <label htmlFor="title-input">Title:</label>
            <input type="text" placeholder="title" id="title-input" value={title} onChange={(e) => setTitle(e.target.value)} />

            <label htmlFor="description">Description:</label>
            <input
              type="text"
              placeholder="description"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <label htmlFor="max-date">Due date:</label>
            <input
              type="date"
              id="max-date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            {error && <p style={{ color: "red", marginTop: 8 }}>{error}</p>}

            <button
              type="button"
              className="task-form submit-btn"
              onClick={handleAdd}
            >
              Add
            </button>
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
