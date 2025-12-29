import React, { useState } from 'react'
import { FaUserCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';
import UserTodo from './UserTodo';

const Users = () => {
  const [active,setActive]=useState(false)
  return (
      <div className={`text-black w-[700px] pt-[100px] `}>
        <div  className={`border-2 ${active? "hidden":"block"}`}>
            <div className='users-text'>Users</div>
            <div className='users-info'>
                <FaUserCircle className='default-user-logo'/>
                <div className='user-name'>Egol9tal</div>
                <div className='user-details' onClick={()=>setActive(true)}>View Data</div>
            </div>
        </div>
            {active && <UserTodo/>}
      </div>
  )
}

export default Users
