import React from 'react'

const login = () => {
  return (
    <div className = "flex flex-col items-center justify-center min-h-screen  bg-gray-100">
        <div className = "flex flex-col items-center justify-center rounded-xl border-2 border-gray-400 gap-10 py-10 bg-gray-200 h-auto w-[30vw]">
            <input type = "email" placeholder = " Enter Email" className = " p-3 border-2 border-gray-300 rounded-2xl  w-[90%]"/>
            <input type = "password" placeholder = " Enter Password" className = " p-3 border-2 border-gray-300 rounded-2xl  w-[90%]"/>
            <button className = "bg-blue-500 text-white py-2.5   rounded-2xl items-center w-[90%] flex justify-center hover:bg-blue-600">Login</button>
        </div>
    </div>
  ) 
}

export default login


