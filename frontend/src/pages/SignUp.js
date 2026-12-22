import React from 'react';
import {Link} from 'react-router-dom'
import { ToastContainer } from 'react-toastify';

function SignUp() {
  return (
    <div className = 'container'>
        <h1>SignUp</h1>
        <form>
            <div>
                <label htmlFor="name">Name</label>
                <input
                    type = 'text'
                    name = 'name'
                    autoFocus
                    placeholder='Enter your Name...'
              />
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    type = 'email'
                    name = 'email'
                    placeholder='Enter your Email...'
                />
            </div>

            <div>
                <label htmlFor="password">Name</label>
                <input
                    type = 'text'
                    name = 'password'
                    placeholder='Enter your Name...'
              />
            </div>

            <button>SignUp</button>
            <span>Already have an account?
                <Link to = "/login">Login</Link>
            </span>
        </form>
        <ToastContainer />
    </div>
  )
}

export default SignUp;