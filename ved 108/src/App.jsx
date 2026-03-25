import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  useEffect(()=>{
    alert("Hey welcome to my page")
  },[])

  useEffect(()=>{
    alert("count was changed")

  },[count])



  return (
    <>
    <Navbar color={"blue"}/>
      
    </>
  )
}

export default App
