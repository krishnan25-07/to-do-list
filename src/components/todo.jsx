import { useState } from "react";

function Todo() {
    const [tasks , setTasks] = useState([
        {
          id: 1,
          text: "Learn React",
          completed:true ,
        },

        {
          id: 2,
          text: "Build a single page react app",
          completed:false ,
        },

        {
          id: 3,
          text: "Complete the Assignment",
          completed:false,
        },
    ]);

    const [newTask, setnewTask] = useState("");

    const handleChange = (event) => {
        setnewTask(event.target.value);
    };

    const handleAdd = () => {
        if(newTask.trim() === "") return;

        const task = {
            id: Date.now(),
            text: newTask,
            completed: false,
        };

        setTasks([...tasks, task]);
        setnewTask("");
    };

    const handleCheck = (id) => {
        const updatedTasks = tasks.map((task) => task.id === id ? {...task, completed: !task.completed} : task);

        setTasks(updatedTasks);
    };

    const handleDelete = (id) => {
        const updatedTasks = tasks.filter((task) => task.id !== id);

        setTasks(updatedTasks);
    };

    return (
        <div className="container">
            <h1>To Do List</h1>
            <div className="input-section">
                <input 
                  type="text"
                  placeholder="Enter task..."
                  value={newTask}
                  onChange={handleChange}
                />

                <button onClick={handleAdd}>Add</button>
            </div>

            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>


                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleCheck(task.id)}
                    />

                    <span
                      className={
                        task.completed ? "check" : ""
                      }
                      >
                        {task.text}
                      </span>

                      <button onClick={() => handleDelete(task.id)}>Delete</button>

                      </li>
                ))}
            </ul>
        </div>
    );

}

export default Todo;