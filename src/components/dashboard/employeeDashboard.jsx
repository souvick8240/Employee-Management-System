import React from 'react'

import Header from '../others/Header'
import TaskListNumber from '../others/taskListNumber'
import TaskList from '../taskList/TaskList'

const EmployeeDashboard = ({
  data,
  handleLogout,
  onTaskStatusChange
}) => {

  return (
    <div className='min-h-screen w-full bg-[#111827] p-5 md:p-10'>

      <Header
        data={data}
        handleLogout={handleLogout}
      />

      <div className='mt-10'>
        <h2 className='text-white text-2xl font-semibold'>
          Dashboard Overview
        </h2>

        <p className='text-gray-400 mt-2'>
          Track your tasks and monitor your progress.
        </p>
      </div>

      <TaskListNumber data={data} />

      <div className='mt-10'>

        <div className='flex justify-between items-center'>
          <div>
            <h2 className='text-white text-2xl font-semibold'>
              My Tasks
            </h2>

            <p className='text-gray-400 text-sm mt-2'>
              Manage and complete your assigned tasks.
            </p>
          </div>
        </div>

        <TaskList
          data={data}
          onTaskStatusChange={onTaskStatusChange}
        />

      </div>

    </div>
  )
}

export default EmployeeDashboard