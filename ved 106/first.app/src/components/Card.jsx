import React from 'react'
import "./Card.css"

const Card = (props) => {
  return (
    <div className='card'>
        <h1>{props.title}</h1>
        <p>{props.description}</p>
        <img src="https://sailingbyte.com/wp-content/uploads/2025/07/coding-1.jpg" 
        style={{border:"2px solid green"}} width="350" alt="" />
      
    </div>
  )
}

export default Card
