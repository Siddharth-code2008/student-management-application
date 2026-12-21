import React, { useEffect } from 'react'
import Navbar from "../components/navbar.jsx"
import { useState } from 'react'
import axios from 'axios'

const Todo = () => {
    useEffect(()=>{
        getStoreTaskData()
    },[])
    const [allTask, setAllTask] = useState([])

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
    
    const draggable = (e)=>{e.preventDefault()} 

    const findTodoTask= allTask.filter((todoTask)=> todoTask.status == "todo" )
    const findInProgressTask=  allTask.filter((inProgressTask)=> inProgressTask.status == "inProgress" )
    const findCompletedTask=  allTask.filter((completedTask)=> completedTask.status == "completed" )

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

    const storeTaskinDB = async ()=>{
        try {
             const response = await axios.post("http://localhost:3000/api/todo/todoTask",
            {
                taskName,
                taskDesc
            }

        )
        console.log(response);
    
        } catch (error) {
            console.log(error);
        }
    }

    

    const getStoreTaskData = async ()=>{
        try {
            const getResponse = await axios.get("http://localhost:3000/api/todo/getTodoTask")
            setAllTask(getResponse.data.tasks)
            
            
        } catch (error) {
            console.log(error);
        }
    }
    
    

    const [taskId, setTaskId] = useState("")
    const [taskStatus, setTaskStatus]= useState("")

    useEffect( () => {
    if (taskId && taskStatus) {
        console.log(taskId,taskStatus );
        changeStatus(taskId, taskStatus);
    }
}, [taskId, taskStatus]);
    


    const changeStatus = async (taskId, taskStatus)=>{
        try {
            await axios.patch(`http://localhost:3000/api/todo/changeStatus/${taskId}/${taskStatus}`)
            await getStoreTaskData()


            
        } catch (error) {
            console.log(error);
        }
    }

    const deleteTask = async (id)=>{

        try {
            await axios.delete(`http://localhost:3000/api/todo/delete/${id}`)
            await getStoreTaskData()


        } catch (error) {
            console.log(error);
        }
    }

  return (
    <div className='w-full' >
        <Navbar/>
        <div className='flex flex-row justify-between p-2'>
            <div className='flex bg-white rounded  min-h-[80vh]  w-[20vw]'></div>

            <div className='flex flex-col  p-2 w-[80vw]'>
                
                <div className='flex justify-between  w-full '>
                    <p className='text-3xl font-bold'>Task Manager</p>
                    <button onClick= {taskHandle} className='flex h-[7vh] justify-center  px-4 rounded-xl  items-center p-2 bg-green-600 hover:cursor-pointer text-white '>Create +</button>
                    
                </div>

                <div className='flex rounded mt-2 h-[80vh] p-4 bg-white gap-5  flex-row justify-between  w-full '>

                    <div onDragOver={draggable} onDrop={()=>{ setTaskStatus("todo")}}  className='border-2  w-[40vw] h-full rounded-xl scrollbar-thin  overflow-y-auto flex-col gap-4 p-2'>

                        <div className='flex flex-row justify-between items-center py-1 px-2  bg-red-200 rounded-xl  w-full'>
                            <p className='flex px-2 text-red-800'>To Do</p>
                            <p>{findTodoTask.length}</p>
                        </div>
                        {
                        findTodoTask.map((newTask)=>{
                        return <div draggable={true}  onDragStart={()=>{
                             setTaskId(newTask._id)
                        }}  className='flex p-2 mt-3 border rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask._id} >
                            <div className='flex flex-row w-full justify-between'>
                                <p className='text-2xl'>{newTask.taskName}</p>
                                <button onClick={()=>{ deleteTask(newTask._id)
                                }} className='flex cursor-pointer items-center justify-center text-sm px-3  py-1 text-white rounded-2xl  bg-red-500 '>Delete</button>
                            </div>

                            <p>{newTask.taskDesc}</p>
                            
                        </div>})}
                  
                    </div>

                    <div  onDragOver={draggable} onDrop={()=>{setTaskStatus("inProgress")}} className='border-2 w-[40vw] h-full rounded-xl scrollbar-thin  overflow-y-auto flex-col gap-4 p-2'>
                        <div className='flex flex-row justify-between items-center py-1 px-2  bg-yellow-200 rounded-xl  w-full'>
                            <p className='flex px-2 text-yellow-800'>In Progress</p>
                            <p>{findInProgressTask.length}</p>
                        </div>
                        {findInProgressTask.map((newTask)=>{
                        return <div draggable={true}  onDragStart={()=>{ setTaskId(newTask._id)}}  
                        className='flex p-2 border mt-3 rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask._id} >
                            <div className='flex flex-row w-full justify-between'>
                                <p className='text-2xl'>{newTask.taskName}</p>
                                <button onClick={()=>{deleteTask(newTask._id)
                                }} className='flex cursor-pointer items-center justify-center text-sm px-3  py-1 text-white rounded-2xl  bg-red-500 '>Delete</button>
                            </div>
                            <p>{newTask.taskDesc}</p>
                           
                            
                        </div>})}
                        
                    </div>

                    <div onDragOver={draggable} onDrop={()=>{ setTaskStatus("completed")}} className='border-2 w-[40vw] h-full rounded-xl scrollbar-thin  overflow-y-auto p-2 flex-col gap-4'>
                        <div className='flex flex-row justify-between items-center py-1 px-2  bg-green-200 rounded-xl w-full'>
                            <p className='flex px-2 text-green-800'>Completed</p>
                            <p>{findCompletedTask.length}</p>
                        </div>
                        {

                        findCompletedTask.map((newTask)=>{
                        return <div draggable={true} onDragStart={()=>{ setTaskId(newTask._id)}}
                        className='flex p-2 mt-3 border rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask._id} >
                            <div className='flex flex-row w-full justify-between'>
                                <p className='text-2xl'>{newTask.taskName}</p>
                                <button onClick={()=>{deleteTask(newTask._id)}} className='flex cursor-pointer items-center justify-center text-sm px-3  py-1 text-white rounded-2xl  bg-red-500 '>Delete</button>
                            </div>
                            <p>{newTask.taskDesc}</p>
                            
                        </div>})}
                        </div>


                    {task && 
                    <div className='flex w-[77vw] h-[76vh]  fixed z-50 items-center justify-center bg-blue-100 '>

                        <form onSubmit={async(e)=>{e.preventDefault(), await storeTaskinDB(), await getStoreTaskData(), taskDisableHandle(), setTaskDesc(''),setTaskName('')}}>
                            <div className='py-5 flex flex-col  border-2 h-auto px-10 rounded bg-gray-300 gap-10'>
                                <p className='text-3xl text-black'>Enter Task Info</p>
                                <input value={taskName} onChange={StoreTaskName} placeholder='Enter Task Name ' type='text' className='p-2  border rounded'></input>
                                <input value={taskDesc} onChange={StoreTaskDesc} placeholder='Enter Task Description' type='text' className='p-2 border rounded '></input>
                                <button  className='px-4 bg-blue-400 cursor-pointer text-white rounded-2xl p-2'>Create Task</button>
                            </div>
                        </form>

                    </div> }

                    


                </div>
            </div>


        </div>
      
    </div>
  )
}

export default Todo
