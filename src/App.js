import './App.css';
import * as f from './functions';
import * as d from './task_data';
import { useEffect, useState } from 'react';

function App() {

  // Mark checkboxes as checked on load for completed tasks
  useEffect(() => {
    document.querySelectorAll('.task.done .task-toggle').forEach(cb => cb.checked = true);
  }, []);

  const [tasks, setTasks] = useState(d.tasks);

  // Ajouter une tâche
  const addTask = (title, description, date, done = false) => {
    setTasks(prev => [
      ...prev,
      { title, description, date, done }
    ]);
  };

  // Supprimer une tâche
  const removeTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  console.log(tasks);

  // let n_tasks = 0;

  // const tasks = {
  //   1: {
  //       "title":"Done",
  //       "description":"I did it!",
  //       "date":"2025-08-13",
  //       "done":true,
  //   }
  // }

  // f.add_task(tasks);

  // f.create_task(tasks[1], 1)

  // for(const [key, value] in d.tasks) {
  //   n_tasks =  f.create_task(value, n_tasks);
  //   console.log(JSON.stringify(value));
  // }
  
  // console.log(localStorage.getItem(`${n_tasks-1}`));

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
              <select id='sort-type' name='sort-type'>
                <option value='name'>Name</option>
                <option value='date'>Date</option>
              </select>
              <button className='icon' id='direction'>↑</button>
            </div>

            <div id='select'>
              <label htmlFor='select-type'>Show:</label>
              <select id='select-type' onChange={(event) => f.show_tasks(event.target.value)}>
                <option value='all'>All</option>
                <option value='done'>Done</option>
                <option value='to-do'>To do</option>
              </select>
            </div>
          </fieldset>
        </section>

        <section id='tasks'>
              {tasks.map((task, i) => (
        <article
          key={i}
          className={`task ${task.done ? "done" : "to-do"}`}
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
          <input
            type="checkbox"
            className="task-toggle"
            onChange={(event) => f.check_task(event.target.closest('.task'))}
          />
        </article>
      ))}
          <article className='task done'>
            <h3>Done</h3>
            <p>I did it!</p>
            <time dateTime='2025-08-13'>August 13, 2025</time>
            <input type='checkbox' className='task-toggle' onClick={(event) => f.check_task(event.target.closest('.task'))}/>
          </article>

          <article className='task to-do'>
            <h3>To Do</h3>
            <p>I haven't done it yet!</p>
            <time dateTime='2025-08-14'>August 14, 2025</time>
            <input type='checkbox' className='task-toggle' onClick={(event) => f.check_task(event.target.closest('.task'))}/>
          </article>
        </section>

        <section id="task-create">
          <h2>New Task</h2>
          <div id='task-form'>
            <label htmlFor="title-input">Title:</label>
            <input type='text' placeholder='title' id='title-input' className='task-form'/>

            <label htmlFor="description">Description:</label>
            <input type='text' placeholder='description' id='description' className='task-form'/>

            <label htmlFor="max-date">Due date:</label>
            <input type='date' id='max-date' className='task-form'/>

            <button className='task-form submit-btn' onClick={ () => addTask("psodjnpiue")}>Add</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
