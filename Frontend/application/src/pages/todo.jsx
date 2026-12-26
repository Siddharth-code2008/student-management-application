import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Sidebar from '../components/sidebar'
import { Pickaxe, ListCheck, SquareCheckBig, Trash  } from 'lucide-react'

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
        setTaskDesc(e.target.value)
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
    <div className='w-screen h-screen' >
        <div className='flex flex-row w-full h-full '>
            <Sidebar/>

            <div className='flex flex-col  w-[80vw]'>
                
                <div className='flex justify-between items-center w-full p-2'>
                    <div className='flex flex-col pl-2 gap-2'>
                        <p className='text-4xl font-bold'>Task Manager</p>
                        <p className='text-xl text-gray-800'>Manage your Tasks and stays productive</p>
                    </div>
                    <button onClick= {taskHandle} className='flex h-[7vh]  justify-center  px-4 rounded-xl  items-center p-2 bg-purple-400 hover:cursor-pointer text-white '> + Create Task </button>
                    
                </div>

                <div className='flex rounded  h-[90vh] p-4 bg-white gap-5  flex-row justify-between  w-full '>

                    <div onDragOver={draggable} onDrop={()=>{ setTaskStatus("todo")}}  className='  w-[40vw] h-full bg-red-200  rounded-xl scrollbar-thin  overflow-y-auto flex-col gap-4 p-2'>

                        <div className='flex flex-row gap-2 '>
                            <p className='font-semibold text-xl flex items-center gap-2' ><ListCheck size={30}  />To Do</p>
                            <p className='font-semibold text-xl'>({findTodoTask.length})</p>
                        </div>
                        {
                        findTodoTask.map((newTask)=>{
                        return <div draggable={true}  onDragStart={()=>{
                             setTaskId(newTask._id)
                        }}  className='flex p-2 mt-3 bg-red-300 rounded min-h-[15vh]  flex-col w-full gap-2 h-auto  ' key={newTask._id} >
                            <div className='flex flex-row h-auto w-full justify-between'>
                                <p className='text-2xl'>{newTask.taskName}</p>
                                <button onClick={()=>{ deleteTask(newTask._id)
                                }} className=' cursor-pointer  text-red-500'><Trash size={20} /></button>
                            </div>

                            <p >{newTask.taskDesc}</p>
                            
                        </div>})}
                    </div>

                    <div  onDragOver={draggable} onDrop={()=>{setTaskStatus("inProgress")}} className=' w-[40vw] h-full bg-yellow-200  rounded-xl scrollbar-thin  overflow-y-auto flex-col gap-4 p-2'>
                        <div className='flex flex-row gap-2'>
                            <p className='font-semibold flex items-center gap-2 text-xl'><Pickaxe size={30} />In Progress</p>
                            <p className='font-semibold text-xl'>({findInProgressTask.length})</p>
                        </div>
                        {findInProgressTask.map((newTask)=>{
                        return <div draggable={true}  onDragStart={()=>{ setTaskId(newTask._id)}}  
                        className='flex p-2 bg-yellow-300 mt-3 rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask._id} >
                            <div className='flex flex-row w-full justify-between'>
                                <p className='text-2xl'>{newTask.taskName}</p>
                                <button onClick={()=>{deleteTask(newTask._id)
                                }} className=' cursor-pointer  text-red-500'><Trash size={20} /></button>
                            </div>
                            <p>{newTask.taskDesc}</p>
                           
                            
                        </div>})}
                        
                    </div>

                    <div onDragOver={draggable} onDrop={()=>{ setTaskStatus("completed")}} className='bg-green-200 w-[40vw] h-full rounded-xl scrollbar-thin  overflow-y-auto p-2 flex-col gap-4'>
                        <div className='flex flex-row gap-2'>

                            <p  className='font-semibold flex items-center gap-2 text-xl' ><SquareCheckBig size={30} />Completed</p>
                            <p  className='font-semibold text-xl' >({findCompletedTask.length})</p>
                        </div>
                        {

                        findCompletedTask.map((newTask)=>{
                        return <div draggable={true} onDragStart={()=>{ setTaskId(newTask._id)}}
                        className='flex p-2 mt-3 bg-green-300 rounded h-[15vh]  flex-col w-full gap-3  ' key={newTask._id} >
                            <div className='flex flex-row w-full justify-between'>
                                <p className='text-2xl'>{newTask.taskName}</p>
                                <button onClick={()=>{deleteTask(newTask._id)}} className=' cursor-pointer  text-red-500'><Trash size={20} /></button>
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
