import React, { useState } from 'react'
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
    const navigate = useNavigate();
    const [loginForm, setLoginForm] = useState({
        username: '',
        password: ''
    });
    const onInputChange = (e) =>{
        const {name, value} = e.target;
       setLoginForm((prev) => ({...prev, [name]: value }))
    }

    const submitLogin = async(e) => {
        e.preventDefault();
        try {
          const res = await api.post('/login', loginForm, {withCredentials: true})
          console.log("res", res)
           if(res.status === 200) {
               console.log("check")
                navigate('/dashboard');
           }

        } catch(error) {
            if(error.response && error.response.data && error.response.data.error) {
               toast(error.response.data.error)
            } else {
                toast.error(error.message || "Something went wrong!");
            }
            
        }
    }


  return (
    <form onSubmit={submitLogin}>
       <h1>Login page</h1>
       <input type='text' name="username" placeholder='Enter your username' value={loginForm.username} onChange={onInputChange} />
        <input type='password' name="password" placeholder='Enter your password' value={loginForm.password} onChange={onInputChange} />
        <button type='submit'>Login</button>
    </form>
  )
}

export default Login