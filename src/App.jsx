import React, { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch('http://localhost:4000/laptops')
      .then((res) => res.json())
      .then((data)=>setData(data))
  }, [])
  return (
    <div className='ota'>
      {
        data.map((laptop)=>(
          <div key={laptop.id}>
          <img src={laptop.avatar} alt="" />
          <h1>{laptop.name}</h1>
        <h2>{laptop.inch}</h2>
        <h2>{laptop.memory}</h2>
        <h2>{laptop.ssd}</h2>
        <h2>{laptop.gpu}</h2>
        <h2>{laptop.cycle}</h2>
        <h2>{laptop.price}$</h2>
          </div>
        ))
      }
    </div>
  )
}

export default App