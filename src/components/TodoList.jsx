import React from 'react'
import { useState } from 'react'
import '../style.css'

const TodoList = () => {
    const [taskList, setTaskList] = useState ([])
    const [input , setInput] = useState ('')
    const handleSubmit = ()=>{
        if (input.trim()=== '') return
        const newTask = {
            text: input.trim(),
            id: Date.now()
        };
        setTaskList ( [...taskList, newTask])
        setInput('')
    };
    const handleRemove = (idToRemove)=>{
        setTaskList((taskList) => taskList.filter((task) => task.id != idToRemove) )

    }
    return (
    <div className="container">
        <input
        name='task'
        value={input}
        placeholder='Enter new task to add'
        onChange={(e)=> setInput(e.target.value)}
        className='input' />
        <button onClick={handleSubmit}
         className='button'>Add task</button>
         <ul className='todos-list'>
            {
                taskList.map ((task)=>(
                    <li className='todo' key={task.id}> {task.text}
                    <button className='close' onClick={() => handleRemove(task.id)}>x</button>
                    </li>
                ))
            }

         </ul>
    </div>

  )
}

export default TodoList