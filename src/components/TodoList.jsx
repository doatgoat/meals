import React, { useState } from 'react'
import '../style.css'
const TodoList = () => {
    const [list, setList] = useState ([])
    const [input , setInput] = useState ('')
    const handleChange = (e) =>{
        setInput(e.target.value);

    }
    const handleSubmit = ()=>{
        setList([...list, input])
    }
    return (

    <div className="container">

      <div className='input'>
      <input 
      name='name'
      placeholder='add task'
      value={input}
      onChange={handleChange}/>
      </div>

     
        <button className='button'  
        type='submit'
        onClick={handleSubmit}>Add task</button>
      

    
        <ul className='todo-list'>
            {list.map((item, index) => (
                <li className='todo'key={index}>{item}</li>
            ))}


        </ul>
      

    </div>
  )
}

export default TodoList