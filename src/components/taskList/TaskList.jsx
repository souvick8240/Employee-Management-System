import React from 'react'

import NewTask from './newTask'
import AcceptTask from './acceptTask'
import CompleteTask from './completeTask'
import FailedTask from './failedTask'

const TaskList = ({ data, onTaskStatusChange }) => {

  const tasks = data.tasks || []

  const newTasks = tasks.filter(task => task.newTask)

  const acceptedTasks = tasks.filter(
    task => task.active && !task.newTask
  )

  const completedTasks = tasks.filter(task => task.completed)

  const failedTasks = tasks.filter(task => task.failed)

  const handleStatusChange = (taskNumber, status) => {
    onTaskStatusChange(data.id, taskNumber, status)
  }

  return (
    <div
      id='Task'
      className='flex flex-nowrap overflow-x-auto items-stretch justify-start gap-5 h-[380px] md:h-[400px] w-full py-5 mt-5'
    >

      <NewTask
        tasks={newTasks}
        onStatusChange={handleStatusChange}
      />

      <AcceptTask
        tasks={acceptedTasks}
        onStatusChange={handleStatusChange}
      />

      <CompleteTask
        tasks={completedTasks}
      />

      <FailedTask
        tasks={failedTasks}
      />

    </div>
  )
}

export default TaskList