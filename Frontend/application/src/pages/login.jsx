import React from 'react'
import { useState } from 'react'
import axios from 'axios'
const login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  
  const emailInput = (e)=>{
    setEmail(e.target.value)
  }

  const passwordInput = (e)=>{
    setPassword(e.target.value)
  }


  const loginUser = async (e)=>{
    e.preventDefault();

    try {
      const loginResponse = await axios.post("http://localhost:3000/api/auth/login",
        {
          email,
          password
        }
      )
      console.log(loginResponse);
      
      
    } catch (error) {
      console.log(error);
    }


  }

  return (
    <div className = "flex flex-col items-center justify-center min-h-screen  bg-gray-100">
        <form onSubmit={loginUser}>
          <div className = "flex flex-col items-center justify-center rounded-xl border-2 border-gray-400 gap-10 py-10 bg-gray-200 h-auto w-[30vw]">
            <input onChange={emailInput} type = "email" placeholder = " Enter Email" className = " p-3 border-2 border-gray-300 rounded-2xl  w-[90%]"/>
            <input onChange={passwordInput} type = "password" placeholder = " Enter Password" className = " p-3 border-2 border-gray-300 rounded-2xl  w-[90%]"/>
            <button className = "bg-blue-500 text-white py-2.5   rounded-2xl items-center w-[90%] flex justify-center hover:bg-blue-600">Login</button>
          </div>
        </form>

    </div>
  ) 
}

export default login


