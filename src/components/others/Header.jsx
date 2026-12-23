import React from 'react'

const Header = ({ data, handleLogout }) => {
    return (
        <div className='flex items-end justify-between'>

            <h1 className='text-2xl font-medium text-white'>
                Hello <br />
                <span className='text-3xl font-semibold'>
                    {data.firstName} 👋
                </span>
            </h1>

            <button
                onClick={handleLogout}
                className='bg-red-500 text-amber-50 px-5 py-2 rounded-sm text-lg font-medium cursor-pointer'
            >
                Log Out
            </button>

        </div>
    )
}

export default Header