import React, { useState } from 'react'
import './pages.css'
import {  useNavigate } from 'react-router-dom';
import HeaderPages from './HeaderPages';
const Login = () => {
    const navigate=useNavigate();
    const [userName,setUsername]=useState("");
    const [password,setPassword]=useState("");
    const [errorActive,setErrorActive]=useState(false)
    const LoginHandler=()=>{
        if (userName == "admin" && password == "admin"){
            console.log(userName)
            console.log(password)
            setErrorActive(false)
            navigate("/dashboard")

        }
        else{
            setErrorActive(true)
        }

    }
  return (
    <div>
          <HeaderPages/>
        <div className='wrapper-login flex justify-center'>
          <div className='container-login flex flex-col items-center'>
            <div className='text-container'>Login</div>
              <div className='username-container  '>
                    <input type='text' id='username' placeholder=' ' required onChange={(e)=>setUsername(e.target.value)}/>
                    <label htmlFor="username">Username</label>
              </div>
              <div className='password-container'>
                    <input type='password' id='password' placeholder=' ' required onChange={(e)=>setPassword(e.target.value)}/>
                    <label htmlFor="password">Password</label>
                </div>
            <div className='error-container'>
                {errorActive &&<div className='error-text'>User or Password is Wrong</div>}
            </div>
            <div className='submit-container'>
                <div className='submit-login' onClick={()=>LoginHandler()}>Enter</div>
            </div>
          </div>
        </div>

    </div>
  )
}

export default Login
