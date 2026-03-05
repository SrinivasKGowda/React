import React from 'react'
import AnimeHoodies from './AnimeHoodies'

const Hoodies = (props) => {
  return (
    <div>

      {/* <h2>Hoodies</h2> */}

      <AnimeHoodies price={props.price} brand={props.brand} />

    </div>
  )
}

export default Hoodies