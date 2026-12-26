import React from 'react'
import {GraduationCap, LayoutGrid, LayoutList, CreditCard } from "lucide-react"

const Sidebar = () => {
  return (
    <div className='w-[20vw] bg-slate-950  p-2 '>
        <p className='text-2xl text-white flex gap-4 mt-3 font-bold'><GraduationCap size={40} />STUDENT HUB</p>
        <div className='flex flex-col mt-10 gap-8'>
            <p className='rounded-xl  text-white cursor-pointer text-xl w-full flex items-center gap-3 font-semibold py-2 px-2  hover:bg-purple-800'><LayoutGrid size={20} />DashBoard</p>
            <p className='rounded-xl text-white  cursor-pointer text-xl w-full flex items-center gap-3 font-semibold py-2 px-2 hover:bg-purple-900'><LayoutList size={20} />Task Manager</p>
            <p className='rounded-xl text-white cursor-pointer text-xl w-full flex items-center gap-3 font-semibold py-2 px-2  hover:bg-purple-900'><CreditCard size={20} />Finance Manager</p>
        </div>

    </div>
  )
}
export default Sidebar
