import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Account from './Componet/Account';
import Register from './Componet/Register';
import Singin from './Componet/Singin';
import Home from './Componet/Home';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Account/>}></Route>
       <Route path='/register' element={<Register/>}></Route>
       <Route path='/singin' element={<Singin/>}></Route>
       <Route path='/home' element={<Home/>}></Route>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
