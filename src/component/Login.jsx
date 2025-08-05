import { signInWithEmailAndPassword, signOut } from 'firebase/auth'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { auth } from '../config/firebase'

const Login = () => {
    const [data, setData] = useState({ email: "", password: "" })
    const navigate = useNavigate()
    function handleLogin(e) {
        e.preventDefault()
        signInWithEmailAndPassword(auth , data.email , data.password)
        .then((res)=>{
         console.log(res)
         alert("Login Successfull")
         navigate("/home")
        })
       setData({email:"" , password :""})
    }
  
    return (
        <div>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder='Enter your Email' value={data.email} onChange={(e) => { setData({ ...data, email: e.target.value }) }} />
                <input type="password" placeholder='Enter your password' value={data.password} onChange={(e) => { setData({ ...data, password: e.target.value }) }} />
                <Link to={'/signup'}> signup</Link>
               
                <button>Login</button>
            </form>
        </div>
    )
}

export default Login