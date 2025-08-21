import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Singin = () => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const navigate=useNavigate();

    const handleLogin=(e)=>{
        e.perventDefault();
        const users=JSON.parse(localStorage.getItem('users'))||[];
        const user = users.find(u =>u.email===email && u.password ===password);

        if(!user){
            alert('Invalid email or password');
            return;
        }

        sessionStorage.setItem('loggedinuser',JSON.stringify(user));
        navigate('/home')
    }
    return (
        <div className='w-full min-h-full flex justify-center items-center'>
            <div className=' h-auto bg-slate-300  w-full max-w-md p-6 rounded-md shadow-md'>
                <div className='w-36 ml-5'><h2 className='text-xl text-left text-black font-bold'>Singin to your Popx account</h2>
                    <p className='text-sm font-thin'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-purple-700 mb-1">Email address*</label>
                        <input
                            type="text"
                            name="email"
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
                            name="password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                            placeholder="Enter your name"
                            required
                        />
                    </div>
                   <Link to='/home'>
                    <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition duration-200"
                    >Login</button></Link>
                </form>
            </div>
        </div>
    )
}

export default Singin
