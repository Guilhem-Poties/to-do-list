import './App.css';
import * as f from './functions';

function App() {

  document.addEventListener("", () => {
    console.log("loaded");

    document.querySelectorAll('.task.done').forEach(element => {

      let checkbox = element.target.closest('.task-toogle');
      checkbox.checked = true;
    });
  })

  return (
    <div className='App'>
      <header>
        <h1 id='title'>To-do list</h1>
      </header>
      <main>
          <div id='sort'>
            <label htmlFor='sort-type'>sort by:</label>
            <select id='sort-type' name='sort-type'>
              <option value='name'>name</option>
              <option value='date'>date</option>
            </select>
            <button className='icon' id='direction'>↑</button>
          </div>
          <div id='select'>
            <label htmlFor='select-type'>show:</label>
            <select id='select-type' onChange={(event) => f.show_tasks(event.target.value)}>
              <option value='all'>all</option>
              <option value='done'>done</option>
              <option value='to-do'>to do</option>
            </select>
          </div>
          <div id='tasks'>
            <div className='task done'>
              <h3>Title</h3>
              <p>I did it !</p>
              <input type='checkbox' className='task-toggle' onClick={(event) => f.check_task(event.target.closest('.task'))}></input>
            </div>
            <div className='task to-do'>
              <h3>Title</h3>
              <p>I haven't done it !</p>
              <input type='checkbox' className='task-toggle' onClick={(event) => f.check_task(event.target.closest('.task'))}></input>
            </div>
          </div>
      </main>
    </div>
  );
  
}

export default App;
