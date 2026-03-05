import React, { useState } from 'react'
import "./new.css"

const COunter = () => {
  let [count,setCount]=useState(0);
  let increment =()=>{
    setCount(count+1);
  }
  let decrement=()=>{
    setCount(count-1);
  }

  let reset=()=>{
    setCount(0);
  }
  return (
    <div className='count'>
    <h2>{count}</h2>
    <br/>
    <button onClick={increment}>Increment</button>
    <br />
    <br /><br />

    <button onClick={decrement}>Decrement</button> 
    <br />
    <br /><br />

    <button onClick={reset}>Reset</button>
    </div>
  )
}

export default COunter