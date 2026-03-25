import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './assets/components/Navbar'
import Card from './assets/components/Card'

function App() {
  const [posts,setPosts]=useState([]);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res)=>res.json())
    .then((data)=>setPosts(data))
    .catch((err)=>console.log(err));
  },[])

  return (
    <>
      <Navbar />
      <div className='cards flex justify-center items-center flex-wrap'>
        {posts.map((post)=>(
          <Card key={post.id} title={post.title} body={post.body}
          />
        ))}
      </div>
      
      
    </>
  )
}

export default App
