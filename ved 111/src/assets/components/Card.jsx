import React from 'react'

function Card({ title = "No Title", body = "No Content" }) {
  return (
    <div className="bg-black w-[320px] h-[250px] m-5 p-4 flex flex-col justify-center items-center text-white rounded-lg">
      <div className="font-bold text-lg text-center">{title}</div>
      <div className="text-sm mt-2 text-center">{body}</div>
    </div>
  )
}

export default Card