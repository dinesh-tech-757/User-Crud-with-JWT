import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
const REGISTER = import.meta.env.VITE_REGISTER_API


const Register = () => {
    const [formData, setFormData] = useState({userId:"", userPassword:""})
    const nav = useNavigate()
        
        const handleSubmit = async (e) => {
            e.preventDefault()
            if(!formData.userId || !formData.userPassword) {
                return alert("Please fill all feilds")
            }
            try {
                const res = await axios.post(REGISTER,formData)
                console.log("Sucess", res.data)
                alert(res.data.msg)
                // setFormData({userId:"", userPassword:""})
                nav('/')
            } catch (error) {
                console.error(error.response.data)
            }
        }
  return (
    <>
    <div>
        <h1 className='text-center p-5 text-2xl font-semibold text-gray-500 shadow-xl'>Users Platform</h1>
    </div>

    <div className='flex flex-col justify-center items-center m-10'>
        <h3 className='text-xl font-semibold text-gray-600 p-5'>Register Form</h3>
        <form action="" onSubmit={handleSubmit} className='flex flex-col border-2 rounded-2xl border-gray-300 p-5'>
            <input type="text" placeholder='User Name' value={formData.userId} onChange={(e) => setFormData({...formData, userId:e.target.value})} className='p-1 bg-blue-100 m-0.5 rounded-2xl pl-4 text-l' />
            <input type="password" placeholder='Password' value={formData.userPassword} onChange={(e) => setFormData({...formData, userPassword:e.target.value})} className='p-1 bg-blue-100 m-0.5 rounded-2xl pl-4 text-l' />
            <div className='flex space-x-8'>
                <button type='submit' className='bg-blue-300 px-5 py-0.5 my-4 flex w-max rounded-2xl'>Submit</button>
                <Link to={'/login'} className='underline text-blue-500'>Login ?</Link>
            </div>
        </form>
    </div>
    </>
  )
}

export default Register
