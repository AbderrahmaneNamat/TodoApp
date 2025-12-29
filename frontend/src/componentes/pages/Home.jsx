import React, { useState } from 'react'
import "../pages/pages.css"
import { Link } from 'react-router-dom'
import HeaderPages from './HeaderPages'
import { FaAnglesDown,FaAnglesRight } from "react-icons/fa6";
import CardGame from '../Games/CardGame';

const Home = () => {
    const [login,setLogin]=useState(false)
    const [page,setPage]=useState(3)
    const [name,setName]=useState(null)
    console.log(page)
  return (
    <div className='home-wrapper'>
      <div className='home-container'>
        <HeaderPages/>
      <div className="instructions">
          <div className="right" onClick={()=>setPage(3)}><FaAnglesRight/></div>
          <div className="down"><FaAnglesDown/></div>
      </div>
        <div className={`home-slider ${page ==2 ? "move-left":""} ${page ==3 ? "move-left2":""}`}>
            <div className=' page flex items-center  '>
                <div className='typing'>hi Welcome </div>
                {!login &&<div className='flex inputname-container'> <input onChange={(e)=>setName(e.target.value)}  className='inputname'  placeholder='Enter Your Name'/><div className={` px-4 rounded-sm bg-blue-400 cursor-pointer`} onClick={()=>setPage(2)}>Go</div></div>}
            </div>
            <div className='page flex items-center flex-col justify-center '>
                <div className='typing'>hi Welcome </div>
                    {name ? <div className='text-4xl text-blue-300 inputname-container'>{name}</div>:<div className='text-4xl text-blue-300 inputname-container'>Unknown</div>}
    
                <div>Do You Wanna Just Play ? click right button</div>
                <div>Do You Wanna Add Todo ? Down Click</div>
            </div>
                <div className='page flex items-center flex-col justify-center '>
                  <CardGame/>
            </div>
        </div>
     </div>
    </div>
  )
}

export default Home
