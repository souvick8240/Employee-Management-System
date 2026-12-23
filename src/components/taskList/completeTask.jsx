import React from 'react'

const CompleteTask = ({ tasks }) => {
  return (
    <>
      {tasks.map((task) => (
        <div
          key={task.taskNumber}
          className='bg-green-600 h-full flex-shrink-0 w-[280px] md:w-[320px] rounded-2xl p-6 shadow-lg'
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

          <div className='mt-8 pt-4 border-t border-white/20 flex justify-between'>
            <span className='text-white/80 text-sm'>
              Task #{task.taskNumber}
            </span>

            <span className='text-white font-semibold text-sm'>
              Completed ✓
            </span>
          </div>
        </div>
      ))}
    </>
  )
}

export default CompleteTask