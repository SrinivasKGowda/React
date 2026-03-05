import React from 'react'
import MensClothing from './MensClothing'

const NavBar = (props) => {
  return (
    <div>

      {/* <h2>NavBar</h2> */}

      <MensClothing price={props.price} brand={props.brand} />

    </div>
  )
}

export default NavBar