import React from 'react'
import NavBar from './NavBar';
import "./Clothing.css"

const Clothing = () => {

  let price = [2500, 3000, 3500, 4400];

  let brand = {
    brandName: "SK",
    color: "white"
  }

  return (
    <div className='cloth'>
      <h1>Clothing</h1>
      <NavBar price={price} brand={brand} />

    

    </div>
  )
}

export default Clothing




  {/* <p>BrandName : {brands.brandName}</p>
      <p>Color : {brands.color}</p>

      <h3>Prices</h3>

      <ol>
        {prices.map((item, index) => (
          <li key={index}>${item}</li>
        ))}
      </ol> */}