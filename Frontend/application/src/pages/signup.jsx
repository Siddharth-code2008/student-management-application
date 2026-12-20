import React, { useState } from 'react'
import axios from "axios"

const SignUp =  () =>  {

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const fullNameInput = (e)=>{
    setFullName(e.target.value)
    
  }

  const emailInput = (e)=>{
    setEmail(e.target.value)
    
  }
  const passwordInput = (e)=>{
    setPassword(e.target.value)
  }
  
  const formHandler = async (e)=>{
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/api/auth/signup",
        {
          fullName,
          email,
          password

        }
      )
      console.log(response);
      
      
    } catch (error) {
      console.log(error);
    
    }
  }
  return (
    <div className ="flex flex-col items-center justify-center min-h-screen  bg-gray-100">
        <form onSubmit={formHandler}>

          <div className ="flex flex-col items-center justify-center rounded-xl border-2 border-gray-400 gap-8 py-10 bg-gray-200 h-auto w-[30vw]">
            <input onChange={fullNameInput} type ="text" placeholder = " Enter Name" className = " p-3 border-2 border-gray-300 rounded-2xl  w-[90%]"/>
            <input onChange={emailInput} type ="email" placeholder = " Enter Email" className = " p-3 border-2 border-gray-300 rounded-2xl  w-[90%]"/>
            <input onChange={passwordInput} type ="password" placeholder = " Enter Password" className = " p-3 border-2 border-gray-300 rounded-2xl  w-[90%]"/>
            <button className ="bg-blue-500 text-white py-2.5 rounded-2xl items-center w-[90%] flex justify-center hover:bg-blue-600">Sign Up</button>
          </div>

        </form>
      
    </div>
  )
}

export default SignUp
