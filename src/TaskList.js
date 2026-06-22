import React from "react";

function TaskList({ tasks, message }) {
  return (
    <div>
      <h3>Task List</h3>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

      <p>{message}</p>
    </div>
  );
}

export default TaskList;