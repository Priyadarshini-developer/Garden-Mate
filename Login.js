import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import 'bootstrap-icons/font/bootstrap-icons.css'
import bgImage from './Assets/bg3.png'

const Login = () => {

  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e) => {
  e.preventDefault()
  // ADMIN LOGIN
  if (
    email === "admingardenland3000@gmail.com" &&
    password === "Admin@123"
  ) {
    localStorage.setItem(
      "isAdmin",
      "true"
    )
    toast.success(
      "Admin Login Successfully!"
    )
    setTimeout(() => {
      navigate("/admin")
    }, 1000)
    return
  }
  const loggedInUser =
    JSON.parse(
      localStorage.getItem("loggedInUser")
    )
  // already  user login 
  if (loggedInUser) {
    toast.warning(
      "User already logged in. Please logout first!"
    )
    return
  }
  //GET SIGNUP USERS
  const users =
    JSON.parse(
      localStorage.getItem("users")
    ) || [] 
  // FIND USER
  const existingUser = users.find(
    (user) => user.email === email
  )
  // User without signup 
  if (!existingUser) {
    toast.error(
      "User not found. Please Sign-up!"
    )
    return
  } 
  //CHECK PASSWORD
  if (existingUser.password !== password) {
    toast.error(
      "Incorrect Password!"
    )
    return
  }
  // LOGIN SUCCESS
  localStorage.setItem(
    "loggedInUser",
    JSON.stringify(existingUser)
  )
  toast.success(
    "Login Successfully!"
  )
  setTimeout(() => {
    navigate("/")
  }, 1000)

}
  return (
    <>

      <style>{`
        .head {
          text-align: center;
          padding:50px;
        }
        span {
          color:#11a941;
        }
        .head p {
          color: gray;
        }
        .register {
          display: flex;
          justify-content: center;
          margin-bottom: 60px;
        }
        .signup-form {
           width: 400px;
           display: flex;
           flex-direction: column;
           padding: 20px;
           border: 1px solid #ccc;
           border-radius: 10px;
           margin-top:30px;
           margin-bottom:30px;
        }
        .signup-form label {
            margin-bottom: 5px;
            font-weight: bold;
        }
        .signup-form input {
          padding: 10px;
          margin-bottom: 15px;
          border: 1px solid #ccc;
          border-radius: 5px;
        }
        .signup-form input:focus {
          outline: none;
          border-color: green;
        }
        .signup-form .btn {
          padding: 10px;
          background-color: #11a941;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
        .signup-form p {
          text-align: center;
          margin-top: 15px;
          margin-bottom: 5px;
        }
        .signup-form a {
          text-align: center;
          color: green;
          text-decoration: none;
        }
        .bg {
          background-color:#e6fbed;
        }
        .password-box {
          position: relative;
          width: 100%;
        }
        .password-box input {
          width: 100%;
          padding: 10px 40px 10px 10px;
          box-sizing: border-box;
        }
        .password-box i {
          position: absolute;
          right: 12px;
          top: 11px;
          cursor: pointer;
          font-size: 18px;
          color: #555;
        }
        .password-box i:hover {
          color: #11a941;
        }
      `}</style>
      <section className='head'>
        <div className='container'>
          <h1 className='text-center'><span>Sign-in </span>To Green Land</h1>
          <p>Sign in to continue your green journey</p>
        </div>
      </section>
      <section className='bg'>
        <div
          className='register' style={{ backgroundImage: `url(${bgImage})` }}>
          <form className='signup-form' onSubmit={handleLogin} >
            <label>Email</label>
            <input type='email' name='email' placeholder='Enter a Email' value={email} onChange={(e) => setEmail(e.target.value)} required />
            <label>Password</label>
            <div className='password-box'>
              <input type={showPassword ? 'text' : 'password'} name='password' placeholder='Enter a Password' value={password} onChange={(e) => setPassword(e.target.value)} required />
              <i className={showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'} onClick={() => setShowPassword(!showPassword)}></i>
            </div>
            <button type='submit' className='btn'  >Sign-in</button>
            <p>Don't have an account?</p>
            <Link to='/sign'>Sign-up</Link>
          </form>
        </div>
        <section className='btm text-center pb-4 display-flex gap-3'>
          <h3><span>Grow</span> With Green Land</h3>
          <p>Explore beautiful plants,discover gardening tips,and make every space a little greener.</p>
        </section>
      </section>
    </>
  )
}
export default Login