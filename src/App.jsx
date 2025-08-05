import React from 'react'
import { Route, Routes } from 'react-router'
import Login from './component/Login'
import Signup from './component/Signup'
import Home from './component/Home'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/home' element={<Home/>}/>
    </Routes>
  )
}

export default App