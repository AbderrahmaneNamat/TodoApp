import React from 'react'
import './dashboardComp.css'
const EditUser = () => {
  return (
      <div className='edituser-wrapper   text-black  pt-[100px]'>
        <div className='edituser-container  '>
           <div className='text-center border-b-2 rounded-2xl py-2 px-4 mb-4'>EditUser</div>
           <div className='username-container '>
                <input type='text' id='username' placeholder=' ' required/>
                <label htmlFor="username">Username</label>
           </div>
           <div className='password-container'>
                <input type='text' id='password' placeholder=' ' required/>
                <label htmlFor="password">Password</label>
            </div>
            <div className='password-container'>
                <input type='text' id='conf-password' placeholder=' ' required/>
                <label htmlFor="conf-password" >Confirm Password</label>
           </div>
           <div className='image-container'>
                <input type="file" />
           </div>
           <div className='addbutton-container'>
                <input type="button"  value="Edit"/>
           </div>
        </div>
      </div>
  )
}

export default EditUser
