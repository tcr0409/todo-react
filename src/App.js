import React from 'react';
import Todo from './Todolist/Todo';
import Form from './Todolist/Form';
import Filterbutton from './Todolist/Filterbutton';



function App(props) {
  return (
    <div className="todoapp stack-large">
      <h1>TodoMatic</h1>
      <Form />
      <div className="filters btn-group stack-exception">
        <Filterbutton name="All"  pressed={true} />
        <Filterbutton name="Active" pressed={false} />
        <Filterbutton name="Completed" pressed={false} />
      </div>
      <h2 id="list-heading">3 tasks remaining</h2>
      <ul
        role="list"
        className="todo-list stack-large stack-exception"
        aria-labelledby="list-heading">
        {props.tasks.map((task) => (
          <Todo
            key={task.id}
            id={task.id}
            name={task.name}
            completed={task.completed}
            
          />
        ))}
      </ul>
    </div>
  );
}


export default App;