import React, { useState, createContext, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

  const [userData, setUserData] = useState({
    employee: [],
    admin: []
  })

  useEffect(() => {
    setLocalStorage()

    const { employee, admin } = getLocalStorage()

    setUserData({ employee, admin })
  }, [])

  // Update the status of an existing task
  const updateTaskStatus = (employeeId, taskNumber, status) => {

    const updatedEmployees = userData.employee.map(employee => {

      if (employee.id !== employeeId) return employee

      const updatedTasks = employee.tasks.map(task => {

        if (task.taskNumber !== taskNumber) return task

        return {
          ...task,
          active: status === 'active',
          newTask: false,
          completed: status === 'completed',
          failed: status === 'failed'
        }
      })

      return {
        ...employee,
        tasks: updatedTasks
      }
    })

    localStorage.setItem('employees', JSON.stringify(updatedEmployees))

    setUserData(prev => ({
      ...prev,
      employee: updatedEmployees
    }))
  }

  // Create and assign a new task
  const createTask = (taskDetails) => {

    const updatedEmployees = userData.employee.map(employee => {

      if (employee.id !== Number(taskDetails.employeeId)) {
        return employee
      }

      const nextTaskNumber = employee.tasks.length > 0
        ? Math.max(...employee.tasks.map(task => task.taskNumber)) + 1
        : 1

      const newTask = {
        taskNumber: nextTaskNumber,
        taskTitle: taskDetails.taskTitle,
        taskDescription: taskDetails.taskDescription,
        taskDate: taskDetails.taskDate,
        category: taskDetails.category,
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }

      return {
        ...employee,
        tasks: [...employee.tasks, newTask]
      }
    })

    localStorage.setItem('employees', JSON.stringify(updatedEmployees))

    setUserData(prev => ({
      ...prev,
      employee: updatedEmployees
    }))
  }

  return (
    <AuthContext.Provider
      value={{
        ...userData,
        updateTaskStatus,
        createTask
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider