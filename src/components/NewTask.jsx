import React, { useState } from 'react'
import Button from './Button';

function NewTask({onAdd}) {
     const[enteredTask,setEnterdTask]=useState();
    function handleChange(event) {
        setEnterdTask(event.target.value)
    }
    function handleClick() {
        if(enteredTask.length > 0)
        {

            onAdd(enteredTask);
            setEnterdTask('');  
        }
    }
  return (
    <div className='flex item-center gap-4'>
      <input type="text" onChange={handleChange} value={enteredTask} className='w-64 px-2 py-1 rounded-sm bg-stone-200'/>
      <Button onClick={handleClick} className='text-stone-700 hover:text-stone-950 '>Add Task</Button>
    </div>
  )
}

export default NewTask
