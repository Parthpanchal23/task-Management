import React from 'react'
import noProjectIMG from"../assets/no-projects.png"
import Button from './Button'
function NoprojectSelected({onStartAddProject}) {
  return (
    <div className='mt-24 text-center w-2/3'>
      <img src={noProjectIMG} className='w-16 h-16 object-contain mx-auto'/>
      <h2 className='text-xl font-bold text-stone-500 my-4'>No Project selected </h2>
      <p className='text-stone-400 mb-4'>Select a project  or got  started with a new one</p>
      <p className='mt-8'>
        <Button onClick={()=>onStartAddProject}>create new  project</Button>
        </p>
    </div>
  )
}

export default NoprojectSelected
