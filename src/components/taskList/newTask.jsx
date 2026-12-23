import React from 'react'

const NewTask = ({ tasks, onStatusChange }) => {
  return (
    <>
      {tasks.map((task) => (
        <div
          key={task.taskNumber}
          className='bg-blue-500 h-full flex-shrink-0 w-[280px] md:w-[320px] rounded-2xl p-6 shadow-lg'
        >
          <div className='flex justify-between items-center'>
            <span className='bg-black/20 text-white px-3 py-1 rounded-md text-xs font-semibold'>
              {task.category}
            </span>

            <span className='text-white text-xs'>
              {task.taskDate}
            </span>
          </div>

          <h2 className='mt-8 text-2xl font-bold text-white'>
            {task.taskTitle}
          </h2>

          <p className='text-white/80 text-sm mt-4 leading-relaxed'>
            {task.taskDescription}
          </p>

          <div className='mt-6'>
            <button
              onClick={() => onStatusChange(task.taskNumber, 'active')}
              className='w-full bg-white text-blue-600 font-semibold py-2 rounded-lg hover:bg-gray-100 transition'
            >
              Accept Task
            </button>
          </div>

          <div className='mt-4 pt-4 border-t border-white/20 flex justify-between'>
            <span className='text-white/80 text-sm'>
              Task #{task.taskNumber}
            </span>

            <span className='text-white font-semibold text-sm'>
              New Task
            </span>
          </div>
        </div>
      ))}
    </>
  )
}

export default NewTask