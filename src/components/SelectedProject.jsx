import React from 'react'
import Task from './Task';

function SelectedProject({project,tasks,onDelete,onAddTask,onDeleteTask}) {
    
    const formattedDate = new Date(project.dueDate).toLocaleDateString('en-us',{
        year:'numeric',
        month:'short',
        day:"numeric"
    }) ;
    return (
    <div className='w-[35rem] mt-16 m-6'>
      <header className='pb-4 mb-4 border-b-2 border-stone-300'>
        <div className='flex item-center justify-between'>

        <h1 className='text-3xl font boldtext-stone-600 mb-2'>{project.Title}</h1>
        <button onClick={onDelete}className='text-stone-600 hover:text-stone-950'>Delete</button>
        </div>
        <p className='mb-4 text-stone-400'>{formattedDate}</p>
        <p className='text-stone-600 whitespace-pre-wrap'>{project.description}</p>
      </header>
     <Task tasks={tasks} onAdd={onAddTask} onDelete={onDeleteTask}/>
    </div>
  )
}

export default SelectedProject
