import React, { useState } from 'react'
import api from '../utils/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        username:'',
        email:'',
        password: ''
    })

    const onInputChange = (e) => {
          const {name, value} = e.target;
          setForm((prev) => ({...prev, 
             [name]: value
          }))
    }

    const submitSignup = async (e) => {
          e.preventDefault();
          try {
            const res = await api.post('/signup', form);
            if(res.status === 200) {
                setForm({
                    username:'',
                    email:'',
                    password: ''
                })

                navigate('/login')
            }


          } catch (error) {
             if(error.response && error.response.data && error.response.data.error) {
                toast(error.response.data.error)
            } else {
                    toast.error(error.message || "Something went wrong!");
             }
          }     
    }
  return (
    <form onSubmit={submitSignup}>
        <h2>Signup</h2>
        <input type="text" placeholder='name' name='username' value={form.username} onChange={onInputChange} />
        <input type='email' placeholder='Email' name="email" value={form.email} onChange={onInputChange} />
        <input type='password' placeholder='Password' name="password" value={form.password} onChange={onInputChange} />
        <button type='submit'>Signup</button>
    </form>
  )
}

export default Signup