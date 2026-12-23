import React from 'react'

const TaskListNumber = ({ data }) => {

  const tasks = data.tasks || []

  const taskStats = [
    {
      id: 1,
      number: tasks.filter(task => task.newTask).length,
      title: 'New Tasks',
      color: 'bg-blue-500',
      icon: '📋'
    },
    {
      id: 2,
      number: tasks.filter(task => task.completed).length,
      title: 'Completed Tasks',
      color: 'bg-green-500',
      icon: '✅'
    },
    {
      id: 3,
      number: tasks.filter(task => task.active && !task.newTask).length,
      title: 'Accepted Tasks',
      color: 'bg-yellow-500',
      icon: '⏳'
    },
    {
      id: 4,
      number: tasks.filter(task => task.failed).length,
      title: 'Failed Tasks',
      color: 'bg-red-500',
      icon: '❌'
    }
  ]

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10'>

      {taskStats.map((task) => (

        <div
          key={task.id}
          className={`${task.color} rounded-2xl p-7 shadow-lg hover:scale-[1.03] transition-transform duration-300`}
        >

          <div className='flex justify-between items-center'>

            <h2 className='text-4xl font-bold text-white'>
              {task.number}
            </h2>

            <span className='text-3xl'>
              {task.icon}
            </span>

          </div>

          <h3 className='text-white text-lg font-semibold mt-5'>
            {task.title}
          </h3>

        </div>

      ))}

    </div>
  )
}

export default TaskListNumber