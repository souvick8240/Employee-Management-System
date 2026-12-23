import React from 'react'

import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'

const AdminDashboard = ({
  data,
  employees,
  handleLogout,
  onCreateTask
}) => {

  return (
    <div className='min-h-screen w-full bg-[#111827] p-5 md:p-10'>

      <Header
        data={{ ...data, firstName: 'Admin' }}
        handleLogout={handleLogout}
      />

      <CreateTask
        employees={employees}
        onCreateTask={onCreateTask}
      />

      <AllTask employees={employees} />

    </div>
  )
}

export default AdminDashboard