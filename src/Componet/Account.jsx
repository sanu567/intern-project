import React from 'react'
import { Link } from 'react-router-dom';
import Register from './Register'

const Account = () => {
  return (
    <div className='w-full min-h-full flex justify-center items-center'>
     <div className='w-72 h-[70vh] mt-20 border-2 flex flex-col justify-center items-center bg-slate-200'>
        <h1 className='text-black font-bold text-xl'>Welcome to Popx</h1>
        <p className='font-thin text-gray-600 text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
       <Link to="/register"> <button className='w-44 h-8 mt-3 border-2-black bg-purple-500'>Create Account</button></Link>
       <Link to="/singin"> <button className='w-44 h-8 mt-3 border-2-black bg-purple-300 text-sm'>Already Registered?Login</button></Link>
     </div>
    </div>
  )
}

export default Account
