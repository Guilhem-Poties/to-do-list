import './App.css';
import { saveTasks, loadTasks, sortTasks } from './utils';
<<<<<<< HEAD
import { useEffect, useState, useMemo } from 'react';

function App() {
  const [tasks, setTasks] = useState(loadTasks());
=======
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
>>>>>>> 060b5b331f0881322071e4b2c1a54ba07f48a102
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");
  const [sortType, setSortType] = useState(
    localStorage.getItem("sortType") || "title"
  );
  const [sortOrder, setSortOrder] = useState(
    localStorage.getItem("sortOrder") || "desc"
  );
  const [filterOption, setFilterOption] = useState(
    localStorage.getItem("filterOption") || "all"
  );

  // Save tasks when they change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Save sort options
  useEffect(() => {
    localStorage.setItem("sortType", sortType);
    localStorage.setItem("sortOrder", sortOrder);
  }, [sortType, sortOrder]);

  // Save filter option
  useEffect(() => {
    localStorage.setItem("filterOption", filterOption);
  }, [filterOption]);

  const addTask = (title, description, date, done = false) => {
    setTasks(prev => [
      ...prev,
      { id: crypto.randomUUID(), title, description, date, done }
    ]);
  };

  const toggleTask = (taskId) => {
    const updatedTasks = tasks.map(t =>
      t.id === taskId ? { ...t, done: !t.done } : t
    );
    setTasks(updatedTasks);
  };

  const handleAdd = () => {
    if (!title.trim() || !description.trim() || !dueDate) {
      setError("Please fill in all fields.");
      return;
    }
    addTask(title, description, dueDate);
    setTitle("");
    setDescription("");
    setDueDate("");
    setError("");
  };

  const handleSort = (sortUpdate) => {
    if (sortUpdate === "type") {
      setSortType(prev => (prev === "title" ? "date" : "title"));
    } else if (sortUpdate === "order") {
      setSortOrder(prev => (prev === "asc" ? "desc" : "asc"));
    }
  };

<<<<<<< HEAD
  // 
  const displayedTasks = useMemo(() => {
    let sorted = sortTasks([...tasks], sortType, sortOrder);
    if (filterOption === "done") {
      sorted = sorted.filter(task => task.done);
    } else if (filterOption === "to-do") {
      sorted = sorted.filter(task => !task.done);
    }
    return sorted;
  });
=======
  const [filterOption, setFilterOption] = useState(
    localStorage.getItem("filterOption") || "all"
  )

  const filteredTask = (isTaskDone) => {
    if (filterOption === "all") return false;
    if (filterOption === "done") return !isTaskDone;
    if (filterOption === "to-do") return isTaskDone;
    return false;
  }
>>>>>>> 060b5b331f0881322071e4b2c1a54ba07f48a102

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
              <select
                id='sort-type'
                name='sort-type'
                value={sortType}
                onChange={() => handleSort("type")}
              >
                <option value='date'>Due date</option>
                <option value='title'>Name</option>
              </select>
              <button
                className='icon'
                id='task-order'
                value={sortOrder}
                onClick={() => handleSort("order")}
              >
                {sortOrder === "asc" ? "▲" : "▼"}
              </button>
            </div>

            <div id='filter'>
              <label htmlFor='filter-option'>Show:</label>
<<<<<<< HEAD
              <select
                id='filter-option'
                value={filterOption}
                onChange={(event) => setFilterOption(event.target.value)}
              >
=======
              <select id='filter-option' value={filterOption}  onChange={(event) => setFilterOption(event.target.value)}>
>>>>>>> 060b5b331f0881322071e4b2c1a54ba07f48a102
                <option value='all'>All</option>
                <option value='done'>Done</option>
                <option value='to-do'>To do</option>
              </select>
            </div>
          </fieldset>
        </section>

        <ul id='tasks'>
<<<<<<< HEAD
          {displayedTasks.map((task) => (
            <li
              key={task.id}
              className={`task ${task.done ? "done" : "to-do"}`}
              onClick={() => toggleTask(task.id)}

=======
          {tasks.map((task) => (
            <li 
              key={task.id} 
              className={`task ${task.done ? "done" : "to-do"}`} 
              onClick={(event) => toggleTask(event.target, task.id)} 
              hidden={filteredTask(task.done)}
>>>>>>> 060b5b331f0881322071e4b2c1a54ba07f48a102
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
<<<<<<< HEAD
              <input
                type="checkbox"
                className="task-toggle"
                checked={task.done}
                readOnly
              />
=======
              <input type="checkbox" className="task-toggle" checked={task.done}/>
>>>>>>> 060b5b331f0881322071e4b2c1a54ba07f48a102
            </li>
          ))}
        </ul>

        <section id="task-create">
          <h2>New Task</h2>
          <div id="task-form">
            <label htmlFor="title-input">Title:</label>
            <input
              type="text"
              placeholder="title"
              id="title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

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

            {error && <p>{error}</p>}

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
