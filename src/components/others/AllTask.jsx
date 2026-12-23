import React from 'react'

const AllTask = ({ employees }) => {

    const getStatus = (task) => {
        if (task.completed) return 'Completed'
        if (task.failed) return 'Failed'
        if (task.newTask) return 'New'
        return 'Active'
    }

    const getStatusColor = (task) => {
        if (task.completed) return 'bg-green-500'
        if (task.failed) return 'bg-red-500'
        if (task.newTask) return 'bg-blue-500'
        return 'bg-yellow-500'
    }

    return (
        <div className='bg-[#1C1C1C] p-5 mt-5 h-[400px] overflow-auto rounded-lg'>

            <div className='text-gray-400 py-3 px-4 flex justify-between border-b border-gray-600 font-semibold'>
                <h2 className='w-1/5'>Employee</h2>
                <h3 className='w-2/5'>Task</h3>
                <h4 className='w-1/5'>Category</h4>
                <h4 className='w-1/5 text-right'>Status</h4>
            </div>

            {employees.map((employee) => (

                employee.tasks.map((task) => (

                    <div
                        key={`${employee.id}-${task.taskNumber}`}
                        className='text-white py-3 px-4 flex justify-between items-center border-b border-gray-700'
                    >

                        <h2 className='w-1/5'>
                            {employee.firstName}
                        </h2>

                        <h3 className='w-2/5'>
                            {task.taskTitle}
                        </h3>

                        <h4 className='w-1/5'>
                            {task.category}
                        </h4>

                        <h4 className='w-1/5 text-right'>
                            <span className={`${getStatusColor(task)} px-3 py-1 rounded-md text-xs font-semibold`}>
                                {getStatus(task)}
                            </span>
                        </h4>

                    </div>

                ))

            ))}

        </div>
    )
}

export default AllTask