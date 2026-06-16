import { useState } from 'react'
import Login from './pages/Login.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { changeLogin } from './store/slice/authSlice.js';
import SigninPage from './pages/signin.jsx';
import { Outlet } from 'react-router-dom';
import Navbar from './pages/Navbar.jsx';


function App() { 
  const dispatch = useDispatch();
 const isLogin = useSelector(red=>red.auth.isLogin) 
  return (
    <div className='bg-linear-to-br h-screen w-screen from-[#000] to-[#715BFF] '>
    
    </div>
  )
}

export default App
