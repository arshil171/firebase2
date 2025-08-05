import React from 'react'
import { auth } from '../config/firebase'
import { signOut } from 'firebase/auth'
import { useNavigate } from 'react-router'

const Home = () => {
  const navigate = useNavigate()
   function handleLogout(e){
    e.preventDefault()
    signOut(auth)
    .then((res)=>{
     console.log(res)
     alert("Logout successfull")
     navigate("/")
    })
    
   }
  return (
    <div><h1>Home</h1>
         <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Home