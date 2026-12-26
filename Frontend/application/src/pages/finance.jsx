import React, { useEffect, useState  } from 'react'
import {Wallet, IndianRupee, TrendingDown, TrendingUp } from "lucide-react"
import axios from "axios"
import Sidebar from '../components/sidebar.jsx'
const Finance = () => {

    useEffect(()=>{
        console.log("useeffect is working ");
        getInputData()
    },[])

    const [allTransaction, setAllTransaction] = useState([])
 
    const getInputData = async ()=>{

        try {
            const allData = await axios.get("http://localhost:3000/api/finance/getTransaction")
            setAllTransaction(allData.data.transactionStatements)
            console.log("get api working ")
            
        } catch (error) {
            console.log(error);
        }
    }
    
    const [showForm, setShowForm]= useState(false)

    const changeShowForm = ()=>{
        setShowForm(true)
    }

    const disableShowForm = ()=>{
        setShowForm(false)
    }

    const [transactionName, setTransactionName] = useState("")

    const storeName = (e)=>{
        setTransactionName(e.target.value)
    }

    const [transactionType, setTransactionType] = useState("")

    const storeType = (e)=>{
        setTransactionType(e.target.value)
    }

    const [transactionAmount, setTransactionAmount] = useState(0)

    const storeAmount = (e)=>{
        setTransactionAmount(e.target.value)
    }

    const saveInputData = async ()=>{

        try {
            await axios.post("http://localhost:3000/api/finance/saveTransaction",
                {transactionName, transactionType, transactionAmount})
            getInputData()
            console.log("save api working ")
            
        } catch (error) {
            console.log(error);
            
        }
    }

    const debitTransactions = allTransaction.filter((statements)=>{
        return statements.transactionType !== "credit"
    })

    const creditTransactions = allTransaction.filter((statements)=>{
        return statements.transactionType !== "debit"
    })

    const calculateDebitAmount = debitTransactions.reduce((debitSum, item)=>{
        return debitSum + item.transactionAmount
    },0)

    const calculateCreditAmount = creditTransactions.reduce((creditSum, item)=>{
        return creditSum + item.transactionAmount
    },0)

    const calculateTotal = calculateCreditAmount - calculateDebitAmount
    
    
  return (
    <div>
        
        <div className='flex w-screen h-screen flex-row'>

            
            <Sidebar/>
            

            <div className='flex flex-col p-3 w-[80vw]'>
                
                <div className='flex w-full  flex-row justify-between'>
                    <div className='flex flex-col gap-2'>
                        <p className='font-bold  text-4xl'>Finance Manager</p>
                        <p className='text-2xl text-gray-500'>Track your Income, expense and balance</p>
                    </div>
                    <button onClick={changeShowForm} className='flex cursor-pointer  justify-center w-[12vw] h-[3vw] items-center   rounded-xl text-white bg-purple-500 '> + Add Transaction </button>
                </div>
                <div className='bg-white w-full h-full  rounded-xl p-2 '>
                   
                    {showForm && 
                    <div className=' w-[74vw] h-[74vh]  rounded-2xl  flex fixed justify-center items-center bg-blue-200'>
                        <form onSubmit={async(e)=>{ e.preventDefault(),disableShowForm(),await saveInputData()}} className='flex w-[30vw]  rounded-2xl  bg-gray-100 border border-gray-400 py-10 px-10 flex-col gap-5 '>
                            <input onChange={storeName} className='flex border  rounded-xl text-sm  border-gray-400 py-3 px-2' type='text' placeholder='Enter Name (like - food/bills/others)'></input>
                            <input onChange={storeType} className='flex border rounded-xl text-sm  border-gray-400 py-3 px-2' type='text' placeholder='Enter Type (credit/debit) '></input>
                            <input onChange={storeAmount} className='flex border rounded-xl text-sm  border-gray-400 py-3 px-2' type='text' placeholder='Enter amount '></input>
                            <button type='submit' className='flex items-center justify-center px-4 py-2 text-white bg-blue-400 rounded-xl '> Submit</button>
                        </form>
                    </div>  }
            
                    <div className='flex flex-row w-full pt-4  justify-between'>

                        <div className='bg-red-300 h-[19vh] flex flex-row gap-4  items-center  pl-6 flex-flex-row  rounded-xl w-[21vw]'>
                            <div className=' p-2 rounded-full h-[7vh] bg-red-400 '><TrendingDown size={30}  className='text-red-800 ' /></div>
                            <div className='flex flex-col '>
                                <p className='text-red-800 flex text-3xl font-medium'><IndianRupee size={35}  className='text-red-800 mt-1  '/> {calculateDebitAmount}</p>
                                <p className=' font-semibold text-xl'> Total Spending</p>
                                
                            </div>
                        </div>

                        <div className='bg-green-300 flex flex-row items-center  pl-6 gap-4 h-[19vh] rounded-xl w-[21vw]'>
                            <div className=' p-2 rounded-full bg-green-500 h-[7vh] '><TrendingUp size={30}  className='text-green-800 ' /></div>
                            <div className='flex flex-col  '>
                                <p className='text-green-800 flex text-3xl font-medium'><IndianRupee size={35}  className='text-green-800 mt-1  '/> {calculateCreditAmount}</p>
                                <p className='font-semibold text-xl'> Total Earning</p>
                                
                            </div>
                        </div>

                        <div className='bg-purple-300 flex flex-row gap-4 items-center  pl-6 h-[19vh] rounded-xl w-[21vw]'>
                            <div className=' p-2 rounded-full h-[7vh] mt-1  bg-purple-500 '><Wallet size={30}/></div>
                            <div className='flex flex-col '>
                                <p className=' text-purple-800 text-3xl flex font-medium'><IndianRupee size={35}  className='text-purple-800 mt-1  '/> {calculateTotal}</p>
                                <p className=' font-semibold text-xl'>Total Balance</p>
                                
                            </div>
                        </div>

                    </div>

                    <div className='flex w-full mt-5 justify-between flex-row'>
                        <div className='flex p-2  rounded-xl border flex-col  border-gray-100 h-[54vh] w-[80vw] '>
                            <div className='flex flex-row justify-between mb-1 w-full'>
                                <p className='text-black text-3xl font-semibold ' >Transactions</p>
                                <div className='flex flex-row gap-4'>
                                    <p className='rounded-2xl px-4 flex items-center bg-green-200 text-green-600'>Credit ({debitTransactions.length})</p>
                                    <p className='rounded-2xl px-4 flex items-center bg-red-200 text-red-600'>Debit ({debitTransactions.length})</p>
                                </div>
                            </div>
                            <div className='w-full flex flex-col'>
                                <div className='w-full flex flex-row justify-between mt-2'>

                                    <div className='flex gap-2 flex-col h-[40vh] overflow-y-auto scroll-auto p-2 w-[36vw] '>

                                        {creditTransactions.map((credit)=>{return <div className='flex rounded-2xl w-full border-2 flex-row  justify-between px-2 py-1 border-green-100'key={credit._id}>
                                            <p className='text-sm truncate max-w-[10vw]  font-normal'>{credit.transactionName}</p>
                                            <p className='text-xs font-normal' >{new Date(credit.createdAt).toLocaleDateString("en-IN")}</p>
                                            <p className='text-sm  text-green-600'>{credit.transactionAmount}</p>
                                        </div>})}

                                    </div>
                                    <div className='flex gap-2  flex-col h-[40vh]  overflow-y-auto scroll-thin mt-1  w-[36vw] '>
                                        {debitTransactions.map((debit)=>{return <div className='flex rounded-2xl w-full border-2 flex-row justify-between px-2 py-1  border-red-100' key={debit._id}>
                                            <p className='text-sm truncate max-w-[10vw]  font-normal'>{debit.transactionName}</p>
                                            <p className='text-xs font-normal' >{new Date(debit.createdAt).toLocaleDateString("en-IN")}</p>
                                            <p className='text-sm text-red-600'>{debit.transactionAmount}</p>
                                        </div>})}

                                    </div>
                                </div>
                                
                            </div>
                        </div>

                    </div> 

                </div>
          
            </div>

        </div>
    </div>
  )
}

export default Finance
