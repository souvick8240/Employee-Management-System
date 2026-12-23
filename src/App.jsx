import React, { useState, useContext, useEffect } from 'react'

import Login from './components/auth/Login'
import EmployeeDashboard from './components/dashboard/employeeDashboard'
import AdminDashboard from './components/dashboard/adminDashboard'

import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)

  const authData = useContext(AuthContext)

  useEffect(() => {

    const loggedInUser = JSON.parse(
      localStorage.getItem('loggedInUser')
    )

    if (!loggedInUser) return

    if (loggedInUser.role === 'employee') {

      const employee = authData.employee.find(
        e => e.id === loggedInUser.id
      )

      if (employee) {
        setUser({
          role: 'employee',
          id: employee.id
        })
      }

    } else if (loggedInUser.role === 'admin') {

      const admin = authData.admin.find(
        a => a.id === loggedInUser.id
      )

      if (admin) {
        setUser({
          role: 'admin',
          id: admin.id
        })
      }
    }

  }, [authData.employee, authData.admin])

  const handleLogin = (email, password) => {

    const employee = authData.employee.find(
      e => e.email === email && e.password === password
    )

    const admin = authData.admin.find(
      a => a.email === email && a.password === password
    )

    if (employee) {

      setUser({
        role: 'employee',
        id: employee.id
      })

      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({
          role: 'employee',
          id: employee.id
        })
      )

    } else if (admin) {

      setUser({
        role: 'admin',
        id: admin.id
      })

      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({
          role: 'admin',
          id: admin.id
        })
      )

    } else {
      alert('Invalid Credentials')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    setUser(null)
  }

  const currentEmployee = authData.employee.find(
    employee => employee.id === user?.id
  )

  const currentAdmin = authData.admin.find(
    admin => admin.id === user?.id
  )

  return (
    <div>

      {!user && (
        <Login handleLogin={handleLogin} />
      )}

      {user?.role === 'employee' && currentEmployee && (
        <EmployeeDashboard
          data={currentEmployee}
          handleLogout={handleLogout}
          onTaskStatusChange={authData.updateTaskStatus}
        />
      )}
{user?.role === 'admin' && currentAdmin && (
  <AdminDashboard
    data={currentAdmin}
    employees={authData.employee}
    handleLogout={handleLogout}
    onCreateTask={authData.createTask}
  />
)}

    </div>
  )
}

export default App