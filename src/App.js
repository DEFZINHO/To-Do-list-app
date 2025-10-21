import {useState} from 'react';
import Navbar from './Navbar';

function App() {
const [tasks, setTasks] = useState([]);
const [input, setInput] = useState('');
const addtask = () => {
  if (input.trim() !== '') {
    setTasks([...tasks, input]);
    setInput('');
  }else {
    alert("Please enter a task");
  }}
  const deletetask=(index) => {
    setTasks(tasks.filter((tasks,i)=>i!==index));
    }
  return (
    <div className="App">
       <Navbar />
      <header className="App-header">
        
       <div className='input-container'>
        <input id='input' 
        type="text" 
        placeholder="Add a new task..." 
        value={input}
        onChange={(e)=>setInput(e.target.value)}/>

        <button id='btn' onClick={addtask}>Add Task</button>
        </div>       
      </header>
      <div className='task-list'>
        <ul>
          {tasks.map((task, index) => (
            <div>
            <li key={index}>{task}</li>
            <button onClick={() => deletetask(index)}>Delete</button>
            </div>
          ))}
        
        
        </ul>
        </div>
        
    </div>
  )};


export default App;
