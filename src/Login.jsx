import React from 'react'
import {useNavigate}from 'react-router-dom'
const Login = () => {
    let a=useNavigate()
  return (
    <div className='r'>
      <div>login id=
         <input type="text" placeholder="login id" /><br></br><br></br>
         password=
         <input type="password" placeholder="Password" /><br></br><br></br>
         <button onClick={() => a('/')}>Login</button>
      </div>
    </div>
  )
}

export default Login
