import React, { useRef } from 'react'
import Input from './Input'
import Modal from './Modal';

function NewProject({onAdd,onCancel}) {
  const modal = useRef()
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function handleSave(params) {
      
      const enteredTitle= title.current.value;
      const enteredDesctiption= description.current.value;
      const enteredDueDate=dueDate.current.value;

      if(enteredTitle.trim()===''||enteredDesctiption.trim()===""||enteredDueDate.trim()==="") {
        modal.current.open();
        return; 
      }

        onAdd({title:enteredTitle,
            description:enteredDesctiption,
            dueDate:enteredDueDate
        })
    }
  return (
    <>
    <Modal ref={modal} buttonCaption="close">
      <h2 className='text-xl font-bold text-stone-700 my-4'>Invalid Input</h2>
      <p className='text-stone-600 mb-4'>Oops... looks like you forgot  to enter a value</p>
      <p className='text-stone-600 mb-4' >PLease make sure you providede a valid value for every input</p>
    </Modal>
    <div className='w-[35rem] mt-16'>
      <menu className='flex items-center justify-end gap-4 my-4'>
        <li><button onClick={onCancel}className='text-stone-800 hover:text-stone-950'>cancel</button></li>
        <li><button onClick={handleSave} className="p-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">save</button></li>
      </menu>
      <div>
        <Input label="Title" ref={title} />
        <Input label="Description" textarea ref={description}/>
        <Input label="Due Date"  type="date" ref={dueDate}/>
      </div>
    </div>
    </>
  )
}

export default NewProject
