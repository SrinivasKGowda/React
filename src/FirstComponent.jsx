import React from 'react'
import "./FirstComponent.css";

function FirstComponent() {
  return (
    <div className='componentContainer'>
      <form>
        <input type="text" placeholder='Enter Username' />
        <input type="password" placeholder='Enter Password' />
        <button>Login</button>
      </form>
    </div>
  )
}

export default FirstComponent