import React from 'react'

const navbar = () => {
  return (
    <div className = "flex justify-between items-center px-4 bg-blue-300 W-[100vw] text-black">
        <a href = "/" className = "text-xl font-bold ">My App</a>
        <a href = "/" className = "text-xl "> finance</a>
        <a href = "/" className = "text-xl ">To-Do </a>
        <a href = "/" className = "text-xl">profile</a>

    </div>
  )
}

export default navbar
