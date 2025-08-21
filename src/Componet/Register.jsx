import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';


const Register = () => {
    const[name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const navigate = useNavigate();

  const handleRegister = (e)=>{
    e.preventDefault();
    const users=JSON.parse(localStorage.getItem('users'))||[];

    if(users.find(u=>u.email===email)){
      alert('Eamil already exists');
      return;
    }
    users.push({name,email,password});
    localStorage.setItem('users',JSON.stringify(users));
    alert('Registerations successful');
    navigate('/singin');
  }
  return (
    <div className='w-full min-h-full flex justify-center items-center'>
      <div className=' h-auto bg-slate-300  w-full max-w-md p-6 rounded-md shadow-md'>
        <div className='w-36 ml-5'><h2 className='text-xl text-left text-black font-bold'>Create your Popx account</h2></div>
        
        <form onSubmit={handleRegister}>
          <div className="mb-4">
          <label className="block text-sm font-medium text-purple-700 mb-1">Full Name*</label>
          <input
            type="text"
            name="fullName"
            value={name}
           onChange={(e)=>setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your name"
            required
          />
        </div>

         <div className="mb-4">
          <label className="block text-sm font-medium text-purple-700 mb-1">Phone number*</label>
          <input
            type="text"
            name="fullName"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your name"
            required
          />
        </div>

         <div className="mb-4">
          <label className="block text-sm font-medium text-purple-700 mb-1">Email address*</label>
          <input
            type="text"
            name="fullName"
             value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your name"
            required
          />
        </div>

         <div className="mb-4">
          <label className="block text-sm font-medium text-purple-700 mb-1">password*</label>
          <input
            type="text"
            name="fullName"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your name"
            required
          />
        </div>

         <div className="mb-4">
          <label className="block text-sm font-medium text-purple-700 mb-1">Company name*</label>
          <input
            type="text"
            name="fullName"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter your name"
            required
          />
        </div>

         <div className="mb-6">
          <label className="block text-sm font-medium text-purple-700 mb-2">Are you an Agency?*</label>
          <div className="flex space-x-6">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="isAgency"
                value="yes"
              
                className="form-radio text-purple-600"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="isAgency"
                value="no"
               
                className="form-radio text-purple-600"
              />
              <span>No</span>
            </label>
          </div>
        </div>
         
         <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition duration-200"
        >
          Create Account
        </button>
        </form>
      </div>
    </div>
  )
}

export default Register
