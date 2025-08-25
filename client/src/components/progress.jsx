import React from 'react'

const Progress = ({percentage}) => {
  return (
    <div className='w-full h-4 rounded-full bg-gray-200 m-2'>
        <div className='bg-blue-600 h-4 rounded-full' style={{width:`${percentage}%`}}></div>
    </div>
  )
}

export default Progress
