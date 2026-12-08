import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css'
import { toast } from 'react-toastify'
import bgImage from './Assets/bg3.png'

const Signup = () => {

  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  //TO STORE AND UPDATE THE FORM DATA 
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phno: '',
    password: '',
    confirmPassword: ''
  })

//TO HELP TO  STORE A UPDATED input VALUE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSignup = (e) => {
    e.preventDefault()
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      toast.error(
        "Password must be 8+ characters with uppercase, lowercase, number & special character!"
      );
      return;
    }
    // Password check
    if (formData.password !== formData.confirmPassword) {
      toast.error("Password does not match!")
      return
    }
    // Get old users
    const users = JSON.parse(localStorage.getItem("users")) || []

    // Check email already exists
    const existingUser = users.find(
      (user) => user.email === formData.email
    )
    if (existingUser) {
      toast.error("Account already exists! Please Login")
      return
    }
    // Create new user
    const newUser = {
      name: formData.name,
      email: formData.email,
      phno: formData.phno,
      password: formData.password
    }
    users.push(newUser)
    // Save in localStorage
    localStorage.setItem("users", JSON.stringify(users))
    toast.success("Account Created Successfully!")
    // Go to login
    setTimeout(() => {
      navigate('/login')
    }, 1500)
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
          font-size: 18px;
          color: #555;
          cursor: pointer;
        }
        .password-box i:hover {
          color: #11a941;
        }
      `}</style>

      <section className='head'>
        <div className='container'>
          <h1 className='text-center'><span>Sign-up </span>To Green Land</h1>
          <p>Create Your Green Account</p>
        </div>
      </section>
      <section className='bg'>
        <div className='register' style={{ backgroundImage: `url(${bgImage})` }} >
          <form className='signup-form' onSubmit={handleSignup} >
            <label>Full Name</label>
            <input type='text' name="name" placeholder='Enter a Name' value={formData.name} onChange={handleChange} required />
            <label>Email</label>
            <input type='email' name='email' placeholder='Enter a Email' value={formData.email} onChange={handleChange} required />
            <label>Phone No</label>
            <input type='tel' name='phno' placeholder='Enter a Phone No' value={formData.phno} onChange={handleChange} required />
            <label>Password</label>
            <div className="password-box">
              <input type={showPassword ? "text" : "password"} name="password" placeholder="Enter a Password" value={formData.password} onChange={handleChange} required/><i className={ showPassword ? "bi bi-eye-slash" : "bi bi-eye"}onClick={() => setShowPassword(!showPassword)}></i>
            </div>            
            <label>Confirm Password</label>
            <div className="password-box">
              <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="Enter a Confirm Password" value={formData.confirmPassword} onChange={handleChange}required/><i className={ showConfirmPassword ? "bi bi-eye-slash" : "bi bi-eye"}onClick={() =>setShowConfirmPassword(!showConfirmPassword)}></i>
            </div>
            <button type='submit' className='btn'>Create Account</button>
            <p>I already have a account?</p>
            <Link to='/login'>Sign-in</Link>
          </form>
        </div>
        <section className='btm text-center pb-4 display-flex gap-3'>
          <h3>Join Our <span>Green</span> Community!</h3>
          <p>Create your account and become a part of Green Land.Discover beautiful plants, gardening ideas, and simple tips to make your surroundings greener and healthier.</p>
        </section>
      </section>
    </>
  )
}

export default Signup