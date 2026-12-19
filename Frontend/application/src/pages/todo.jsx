import React from 'react'
import Navbar from "../components/navbar.jsx"
import { useState } from 'react'

const todo = () => {


    const[task, setTasks] =  useState(false)

    const taskHandle = () =>{
        setTasks(true)
    }

    const taskDisableHandle = ()=>{
        setTasks(false)
    }

    const [taskName, setTaskName] = useState('')

    const StoreTaskName = (e)=>{
        setTaskName(e.target.value)
    }

    const [taskDesc, setTaskDesc] = useState('')

    const StoreTaskDesc = (e)=>{
        setTaskDesc(e.target.value )

    }

    
    const [arrayOfTask, setArrayOfTask] = useState([])

    const pushTasks =()=>{ setArrayOfTask((prevTasks) => [
    ...prevTasks,
    {
        id: Date.now(),
        taskName,
        taskDesc,
        status: "todo"
    }
    ])}

    const draggable = (e)=>{e.preventDefault()} 

   

    const findTodoTask=  arrayOfTask.filter((todoTask)=> todoTask.status == "todo" )
    const findInProgressTask=  arrayOfTask.filter((inProgressTask)=> inProgressTask.status == "inProgress" )
    const findCompletedTask=  arrayOfTask.filter((completedTask)=> completedTask.status == "completed" )

    const [showTaskTodo, setShowTaskTodo] = useState(false)

    const displayTaskTodo = ()=>{
        setShowTaskTodo(true)
    }

    const [showTaskInProgress, setShowTaskInProgress] = useState(false)

    const displayTaskInProgress = ()=>{
        setShowTaskInProgress(true)
    }

    const [showTaskCompleted, setShowTaskCompleted] = useState(false)

    const displayTaskCompleted = ()=>{
        setShowTaskCompleted(true)
    }

    const [draggedId, setdraggedId] = useState("")



   const draggedFunctionality = (status) => {

    setArrayOfTask(arrayOfTask.map((task) => {

        if (task.id === draggedId) {
            return {
                id: task.id,
                taskName: task.taskName,
                taskDesc: task.taskDesc,
                status: status
            }
        }

        return task;

    }));

}

  return (
    <div className='w-full' >
        <Navbar/>
        <div className='flex flex-row justify-between p-2'>
            <div className='flex bg-white rounded  min-h-[80vh]  w-[20vw]'></div>

            <div className='flex flex-col p-2 w-[80vw]'>
                
                <div className='flex justify-between  w-full '>
                    <p className='text-3xl font-bold'>Task Manager</p>
                    <button onClick= {taskHandle} className='flex h-[7vh] justify-center  px-4 rounded-xl  items-center p-2 bg-green-600 hover:cursor-pointer text-white '>Create +</button>
                    
                </div>

                <div className='flex rounded mt-2 h-[80vh] p-3 bg-white gap-5  flex-row justify-between  w-full '>

                    <div onDragOver={draggable} onDrop={()=>{displayTaskTodo(), draggedFunctionality("todo")}}  className='border-2  w-[40vw] h-full rounded-xl scrollbar-thin  overflow-y-auto flex-col gap-4 p-2'>
                        <p className='flex px-2 w- py-1 justify-center mb-3 bg-red-200 text-red-800 rounded-xl'>To Do</p>
                        {showTaskTodo && 
                        findTodoTask.map((newTask)=>{
                        return <div draggable={true}  onDragStart={()=>{
                            setdraggedId(newTask.id)
                        }}  className='flex p-2 mb-3 border rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask.id} >
                            <p className='text-2xl'>{newTask.taskName}</p>
                            <p>{newTask.taskDesc}</p>
                            
                        </div>})}
                  
                    </div>

                    <div  onDragOver={draggable} onDrop={()=>{ displayTaskInProgress(), draggedFunctionality("inProgress")}} className='border-2 w-[40vw] h-full rounded-xl scrollbar-thin  overflow-y-auto flex-col gap-4 p-2'>
                        <p className='flex px-2 mb-3 py-1 justify-center bg-yellow-200 text-yellow-800 rounded-xl'>In Progress</p>
                        {showTaskInProgress && 

                        findInProgressTask.map((newTask)=>{
                        return <div draggable={true}  onDragStart={()=>{setdraggedId(newTask.id)}}  
                        className='flex p-2 border mb-3 rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask.id} >
                            <p className='text-2xl'>{newTask.taskName}</p>
                            <p>{newTask.taskDesc}</p>
                           
                            
                        </div>})}
                        
                    </div>

                    <div onDragOver={draggable} onDrop={()=>{ displayTaskCompleted(), draggedFunctionality("completed")}} className='border-2 w-[40vw] h-full rounded-xl scrollbar-thin  overflow-y-auto p-2 flex-col gap-4'>
                        <p className='flex mb-3 px-2 w- py-1 justify-center bg-green-200 text-green-800 rounded-xl'>Completed</p>
                        {showTaskCompleted && 

                        findCompletedTask.map((newTask)=>{
                        return <div draggable={true} onDragStart={()=>{setdraggedId(newTask.id)}}
                        className='flex p-2 mb-3 border rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask.id} >
                            <p className='text-2xl'>{newTask.taskName}</p>
                            <p>{newTask.taskDesc}</p>
                            
                        </div>})}
                        </div>


                    {task && 
                    <div className='flex w-[77vw] h-[76vh]  fixed z-50 items-center justify-center bg-blue-100 '>

                        <form onSubmit={(e)=>{e.preventDefault()}}>
                            <div className='py-5 flex flex-col   border-2 h-auto px-10 rounded bg-gray-300 gap-10'>
                                <p className='text-3xl text-black'>Enter Task Info</p>
                                <input value={taskName} onChange={StoreTaskName} placeholder='Enter Task Name ' type='text' className='p-2  border rounded'></input>
                                <input value={taskDesc} onChange={StoreTaskDesc} placeholder='Enter Task Description' type='text' className='p-2 border rounded '></input>
                                <button onClick={()=>{
                                    displayTaskTodo(), taskDisableHandle(), pushTasks(), setTaskDesc(''),setTaskName('')
                                }}  className='px-4 bg-blue-400 cursor-pointer text-white rounded-2xl p-2'>Create Task</button>
                            </div>
                        </form>

                    </div> }

                    


                </div>
            </div>


        </div>
      
    </div>
  )
}

export default todo
