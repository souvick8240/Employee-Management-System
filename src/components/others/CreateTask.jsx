import React, { useState } from 'react'

const CreateTask = ({ employees, onCreateTask }) => {

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')

  const submitHandler = (e) => {

    e.preventDefault()

    if (
      !taskTitle.trim() ||
      !taskDescription.trim() ||
      !taskDate ||
      !assignTo ||
      !category.trim()
    ) {
      alert('Please fill in all the fields.')
      return
    }

    onCreateTask({
      taskTitle: taskTitle.trim(),
      taskDescription: taskDescription.trim(),
      taskDate,
      employeeId: assignTo,
      category: category.trim()
    })

    alert('Task created and assigned successfully!')

    setTaskTitle('')
    setTaskDescription('')
    setTaskDate('')
    setAssignTo('')
    setCategory('')
  }

  return (
    <div>

      <div className='mt-10'>

        <div className='mb-6'>
          <h2 className='text-3xl font-semibold text-white'>
            Create New Task
          </h2>

          <p className='text-gray-400 mt-2'>
            Assign tasks to your team and keep projects moving.
          </p>
        </div>

        <form
          onSubmit={submitHandler}
          className='flex flex-wrap items-start justify-between gap-8 bg-[#1F2937] border border-gray-700 rounded-2xl p-6 md:p-10 shadow-xl'
        >

          <div className='w-full md:w-[48%]'>

            {/* Task Title */}
            <div className='mb-6'>
              <h3 className='text-gray-200 mb-2 font-medium'>
                Task Title
              </h3>

              <input
                required
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                type='text'
                placeholder='Make a UI design'
                className='w-full bg-[#111827] border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-violet-500 transition'
              />
            </div>

            {/* Date */}
            <div className='mb-6'>
              <h3 className='text-gray-200 mb-2 font-medium'>
                Date
              </h3>

              <input
                required
                value={taskDate}
                onChange={(e) => setTaskDate(e.target.value)}
                type='date'
                className='w-full bg-[#111827] border border-gray-600 rounded-lg px-4 py-3 text-gray-300 outline-none focus:border-violet-500 transition'
              />
            </div>

            {/* Assign Employee */}
            <div className='mb-6'>
              <h3 className='text-gray-200 mb-2 font-medium'>
                Assign To
              </h3>

              <select
                required
                value={assignTo}
                onChange={(e) => setAssignTo(e.target.value)}
                className='w-full bg-[#111827] border border-gray-600 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500 transition'
              >
                <option value='' disabled>
                  Select an employee
                </option>

                {employees.map(employee => (
                  <option
                    key={employee.id}
                    value={employee.id}
                    className='bg-[#111827]'
                  >
                    {employee.firstName}
                  </option>
                ))}

              </select>
            </div>

            {/* Category */}
            <div className='mb-6'>
              <h3 className='text-gray-200 mb-2 font-medium'>
                Category
              </h3>

              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className='w-full bg-[#111827] border border-gray-600 rounded-lg px-4 py-3 text-white outline-none focus:border-violet-500 transition'
              >
                <option value='' disabled>
                  Select a category
                </option>

                <option value='Design'>Design</option>
                <option value='Development'>Development</option>
                <option value='Documentation'>Documentation</option>
                <option value='Bug Fixing'>Bug Fixing</option>
                <option value='Marketing'>Marketing</option>
                <option value='Research'>Research</option>
                <option value='Testing'>Testing</option>

              </select>
            </div>

          </div>

          {/* Description */}
          <div className='w-full md:w-[48%] flex flex-col'>

            <h3 className='text-gray-200 mb-2 font-medium'>
              Description
            </h3>

            <textarea
              required
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              placeholder='Write a detailed description of the task...'
              className='w-full h-64 bg-[#111827] border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none resize-none focus:border-violet-500 transition'
            />

            <button
              type='submit'
              className='mt-6 w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-lg shadow-violet-900/30'
            >
              Create Task
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default CreateTask