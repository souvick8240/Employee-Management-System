import React, { useState } from 'react'

const Login = ({handleLogin}) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandeler = (e) => {
    e.preventDefault()
    handleLogin(email,password)
    setEmail("")
    setPassword("")
  }

  return (
    <div className='flex justify-center items-center h-screen w-screen bg-[#111827] px-4'>

      <div className='w-full max-w-md border border-gray-700 bg-[#1F2937] rounded-2xl p-8 md:p-12 shadow-2xl'>

        <div className='text-center mb-8'>
          <h1 className='text-4xl font-bold text-white tracking-wide'>
            Welcome Back
          </h1>
          <p className='text-gray-400 mt-3 text-sm'>
            Login to access your workspace
          </p>
        </div>

        <form onSubmit={submitHandeler} className='flex flex-col items-center justify-center'>

          <div className='w-full mb-5'>
            <label className='text-gray-300 text-sm font-medium mb-2 block'>
              Email Address
            </label>

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className='w-full border border-gray-600 rounded-lg px-4 py-3 text-white text-base outline-none bg-[#111827] placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition'
              type='email'
              placeholder='Enter your email'
            />
          </div>

          <div className='w-full mb-6'>
            <label className='text-gray-300 text-sm font-medium mb-2 block'>
              Password
            </label>

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className='w-full border border-gray-600 rounded-lg px-4 py-3 text-white text-base outline-none bg-[#111827] placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition'
              type='password'
              placeholder='Enter your password'
            />
          </div>

          <button
            type='submit'
            className='w-full bg-violet-600 hover:bg-violet-700 text-white rounded-lg px-4 py-3 text-lg font-semibold cursor-pointer transition duration-200 shadow-lg shadow-violet-900/30'
          >
            Login
          </button>

        </form>

        <p className='text-gray-500 text-xs text-center mt-8'>
          Employee Management System
        </p>

      </div>
    </div>
  )
}

export default Login