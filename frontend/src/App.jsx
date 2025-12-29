import React from 'react'
import Login from './componentes/pages/Login'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './componentes/pages/Dashboard'
import Home from './componentes/pages/Home'
import Register from './componentes/pages/Register'
import UserTodo from './componentes/dashboardComp/UserTodo'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dashboard/user' element={<UserTodo/>}/>
      </Routes>

    </div>
  )
}

export default App
