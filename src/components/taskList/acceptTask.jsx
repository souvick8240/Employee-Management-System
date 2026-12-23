import React from 'react'

const AcceptTask = ({ tasks, onStatusChange }) => {
  return (
    <>
      {tasks.map((task) => (
        <div
          key={task.taskNumber}
          className='bg-yellow-500 h-full flex-shrink-0 w-[280px] md:w-[320px] rounded-2xl p-6 shadow-lg'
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

          <div className='flex gap-3 mt-6'>
            <button
              onClick={() => onStatusChange(task.taskNumber, 'completed')}
              className='flex-1 bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 transition'
            >
              Complete
            </button>

            <button
              onClick={() => onStatusChange(task.taskNumber, 'failed')}
              className='flex-1 bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700 transition'
            >
              Fail
            </button>
          </div>

          <div className='mt-4 pt-4 border-t border-white/20 flex justify-between'>
            <span className='text-white/80 text-sm'>
              Task #{task.taskNumber}
            </span>

            <span className='text-white font-semibold text-sm'>
              Accepted
            </span>
          </div>
        </div>
      ))}
    </>
  )
}

export default AcceptTask