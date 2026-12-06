import { useState } from 'react';
import './index.css'
const App =()=>{
  console.log("tasks")
  
  const [task, useTask] = useState("");

  let tasks =[]

  const handleAddTask = (e)=>{
    e.preventDefault();

    console.log("clicking button", task, e.target.value);

    tasks.push(task);
    useTask("");

    console.log(tasks)
  }
  return (
    <>
    <div className="title">Todo list</div>
    <div className='inputtodo'>
      <input type="text" value={task} onChange={(e)=>useTask(e.target.value)}/>
      <button className="add-button" onClick={(e)=> handleAddTask(e)}>add task</button>
    </div>
    <div>
      <Todo/>
    </div>
    </>
  )
}


const Todo = () =>{
  
  const todo= ["task1","task2","task3","task4","task5","task6","task7"];
  return <>
  <div className='todobody'>
    {
      todo.map((t)=>
       <p className='textbody'>
        {t}
      </p>)
    }
  </div>
  </>
}

export default App;