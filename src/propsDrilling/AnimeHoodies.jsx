import React from 'react'
import hoodie from './Hoddie.jpg'

const AnimeHoodies = (props) => {
  return (
    <div>

      {/* <h2>Anime Hoodies</h2> */}
      
      <img src={hoodie} width="350" alt="Hoodie"/>

      <p>Brand : {props.brand.brandName}</p>
      <p>Color : {props.brand.color}</p>

      <h3>Prices</h3>

      <ol>
  {props.price.map((item,index)=>{
    return <li key={index}>${item}</li>
  })}
</ol>

      {/* <img src={hoodie} width="200" alt="Hoodie"/> */}

    </div>
  )
}

export default AnimeHoodies