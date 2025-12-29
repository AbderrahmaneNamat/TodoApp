import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const HeaderPages = () => {
        const [login,setLogin]=useState(false)
  return (
        <div className='home-header-wrapper'>
            <div className='home-header-container'>
                <Link to={'/'}><div className='home-logo cursor-pointer'>Ego<span>L9tal</span></div></Link>
                {!login && <div className='sign-container'><Link to={'/register'}><div className='sign-up'>Signup</div></Link><Link to={'/login'}><div className='sign-in'>Sign in</div></Link></div>}
            </div>
        </div>
  )
}

export default HeaderPages
