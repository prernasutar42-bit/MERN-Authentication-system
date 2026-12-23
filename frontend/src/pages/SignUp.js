import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import { handleSuccess,handleError } from '../utils';


function SignUp() {
const [signUpInfo ,setsignUpInfo] = useState({
    name:'',
    email:'',
    password:'',
})
const navigate = useNavigate();
const handleChange = (e)=>{
    const {name , value} = e.target;
    console.log(name,value);
    const copysignUpInfo = {...signUpInfo};
    copysignUpInfo[name] = value;
    setsignUpInfo(copysignUpInfo);
}
console.log('signUpInfo->',signUpInfo);

const handleSignUp = async (e)=>{
    e.preventDefault();
    const {name , email , password} = signUpInfo;
    if(!name || !email || !password){
        return handleError('All Fields are Required');
    }
    try{
       const url = "http://localhost:8080/auth/signup";
       const response = await fetch(url,{
        method: "POST",
        headers: {
                'Content-Type': 'application/json'  
        },
        body: JSON.stringify(signUpInfo),
       });

        const result = await response.json();
        const {success , message , error} = result;
        if(success){
            handleSuccess(message);
            setTimeout(()=>{
                navigate('/login')
            },1000)
        }else if(error){
            const details = error?.details[0].message;
            handleError(details);
        }else if(!success){
            handleError(message);
        }
        console.log(result);
    }catch(err){
        handleError(err);
    }
}

  return (
    <div className = 'container'>
        <h1>SignUp</h1>
        <form onSubmit={handleSignUp}> 
            <div>
                <label htmlFor="name">Name</label>
                <input
                    onChange={handleChange}

                    type = 'text'
                    name = 'name'
                    autoFocus
                    placeholder='Enter your Name...'
                    value = {signUpInfo.name}
              />
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    onChange={handleChange}
                    type = 'email'
                    name = 'email'
                    placeholder='Enter your Email...'
                    value = {signUpInfo.email}

                />
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input
                    onChange={handleChange}
                    type = 'password'
                    name = 'password'
                    placeholder='Enter your Password...'
                    value = {signUpInfo.password}

              />
            </div>

            <button type = 'submit' class="button-63" role="button">SignUp</button>
            <span>Already have an account?
                <Link to = "/login">Login</Link>
            </span>
        </form>
        <ToastContainer />
    </div>
  )
}

export default SignUp;