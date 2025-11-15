import React, { useState } from 'react';

const Todo = () => {
  const [tasks, setTasks] = useState([]);      // useState inside the component
  const [input, setInput] = useState('');

  const addTask = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, input]);
      setInput('');
    }
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ width: '400px', margin: 'auto', padding: '20px', backgroundColor: '#f0f0f0', borderRadius: '8px' ,height:"400px"}}>
      <h2 style={{height:'50px',backgroundColor:"lightcoral",justifyContent:"space-around"}}>To-Do List</h2>
      
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add task"
        style={{ width: '100%', padding: '10px', marginBottom: '10px', fontSize: '16px' }}
      />
      
      <button onClick={addTask} style={{ width: '100%', padding: '10px', fontSize: '16px' }}>
        Add
      </button>

      <div style={{ marginTop: '20px' }}>
        {tasks.map((task, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span>{task}</span>
            <button onClick={() => deleteTask(index)}>❌</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo;

