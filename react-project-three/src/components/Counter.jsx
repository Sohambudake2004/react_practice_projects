import React, { useState } from 'react'
import './Counter.css'

const Counter = () => {
    //useState Hook 
    const [count , setCount] = useState(0);
  return (
    <div className='counter-counter'>
        <p id='para'>You have clicked {count} times</p>
        <button id='btn' onClick={()=> { setCount(count+1)}}>Click me</button>
    </div>
  )
}

export default Counter