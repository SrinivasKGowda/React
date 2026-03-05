import React from 'react'
import Hoodies from './Hoodies'

const MensClothing = (props) => {
  return (
    <div>

      {/* <h2>Mens Clothing</h2> */}

      <Hoodies price={props.price} brand={props.brand} />

    </div>
  )
}

export default MensClothing