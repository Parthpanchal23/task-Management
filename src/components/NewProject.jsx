import React, { useRef } from 'react'
import Input from './Input'

function NewProject({onAdd}) {
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function handleSave(params) {
        const enteredTitle= title.current.value()
        const enteredDesctiption= description.current.value()
        const enteredDueDate=dueDate.current.value()
        onAdd({title:enteredTitle,
            description:enteredDesctiption,
            dueDate:enteredDueDate
        })
    }
  return (
    <div className='w-[35rem] mt-16'>
      <menu className='flex items-center justify-end gap-4 my-4'>
        <li><button className='text-stone-800 hover:text-stone-950'>cancel</button></li>
        <li><button onClick={handleSave} className="p-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">save</button></li>
      </menu>
      <div>
        <Input label="Title" ref={title} />
        <Input label="Description" textarea ref={description}/>
        <Input label="Due Date" ref={dueDate}/>
      </div>
    </div>
  )
}

export default NewProject
