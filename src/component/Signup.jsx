import { createUserWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { auth } from '../config/firebase'
import { useNavigate } from 'react-router'

const Signup = () => {
    const [data, setData] = useState({ email: "", password: "" })
    const navigate = useNavigate()
    function handleSignup(e) {
        e.preventDefault()
        createUserWithEmailAndPassword(auth, data.email, data.password)
            .then((res) => {
                console.log(res)
                alert("signup successfull")
                navigate("/")
            })
            .catch((err)=>{
             console.log(err)
            })
        setData({email: "" , password :""})
    }

    return (
        <div>
            <form onSubmit={handleSignup}>
                <input type="email" placeholder='Enter your Email' value={data.email} onChange={(e) => { setData({ ...data, email: e.target.value }) }} />
                <input type="password" placeholder='Enter your password' value={data.password} onChange={(e) => { setData({ ...data, password: e.target.value }) }} />
              
                <button>Sign Up</button>
            </form>
        </div>
    )
}

export default Signup