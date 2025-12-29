import React, { useEffect, useRef, useState } from 'react'
import Users from '../dashboardComp/Users'
import AddUser from '../dashboardComp/AddUser'
import EditUser from '../dashboardComp/EditUser'
import UserTodo from '../dashboardComp/UserTodo'

const Dashboard = () => {

    const [ele,setEle]=useState(false)

    const nav=["Users","Info","Profile"]
   
  return (
    <div>
      {/* party1 */}
        <div className='dashboard-header'>Dashboard</div>

      {/* party2 */}
      <div className='flex dashboard-parts-container '>
        <div className='dashboard-nav flex dashboard-part1-container  '>
          <div className='items'>
            <div onMouseEnter={()=>setEle(1)} onMouseLeave={()=>setEle(null)} className={`${ele == 1 ? "w-[400px]":"w-5 text-transparent"} item`}>Users</div>
            <div onMouseEnter={()=>setEle(2)} onMouseLeave={()=>setEle(null)} className={`${ele == 2 ? "w-[400px]":"w-5 text-transparent"} item`}>Users</div>
            <div onMouseEnter={()=>setEle(3)} onMouseLeave={()=>setEle(null)} className={`${ele == 3 ? "w-[400px]":"w-5 text-transparent"} item`}>Users</div>
          </div>
        </div>
        {/* part3 - Content */}
        <div className=' dashboard-part2-container '>
          <Users/>
          {/* <UserTodo/> */}
          {/* <AddUser/> */}
          {/* <EditUser/> */}
        </div>
      </div>

    </div>
  )
}

export default Dashboard
