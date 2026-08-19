import React from 'react'
import {useNavigate}from 'react-router-dom'


const Home = () => {
    let b=useNavigate()
  return (
     <div className='n'>
    <div className='b'>
       <button onClick={() => b('/login')}>Log Out</button>
       <div className='m'>Home

       </div>
    </div>
    </div>
  )
}

export default Home