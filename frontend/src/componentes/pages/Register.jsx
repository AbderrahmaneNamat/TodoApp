import React, { useState } from 'react'
import './pages.css'
import HeaderPages from './HeaderPages'

const Register = () => {
  const [userName, setUserName] = useState("")
  const [password, setPassword] = useState("")
  const [confPassword, setConfPassword] = useState("")
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!userName.trim()) {
      newErrors.userName = "Username is required"
    }

    if (password !== confPassword) {
      newErrors.password = "Passwords do not match"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      console.log("Register success")
    }
  }

  return (
    <>
      <HeaderPages />

      <div className='wrapper-login flex justify-center'>
        <form
          className='container-login flex flex-col items-center'
          onSubmit={handleSubmit}
        >
          <div className='text-container'>Register</div>

          <div className='username-container'>
            <input
              type='text'
              id='username'
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
            <label htmlFor="username">Username</label>
            {errors.userName && (
              <div className='error-text'>{errors.userName}</div>
            )}
          </div>

          <div className='password-container'>
            <input
              type='password'
              id='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
          </div>

          <div className='password-container'>
            <input
              type='password'
              id='conf-password'
              value={confPassword}
              onChange={(e) => setConfPassword(e.target.value)}
              required
            />
            <label htmlFor="conf-password">Confirm Password</label>
            {errors.password && (
              <div className='error-text'>{errors.password}</div>
            )}
          </div>

          <button type='submit' className='submit-login'>
            Enter
          </button>
        </form>
      </div>
    </>
  )
}

export default Register
