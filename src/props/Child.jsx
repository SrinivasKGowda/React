import React from 'react'

const Child = ({name,property,arr,detalis,isPlaced,greet}) => {
  return (
    // <div>Child</div>
    // <p>{props.name}</p> pass props as an arugument and do this it is other way
<div>
  <p> Name : { name}</p>
<p> land in acer :{property}</p>
{/* <p>{array}</p> */}
<p> name : {detalis.name1}</p>
<p> age : {detalis.age}</p>
<p> place : {detalis.place}</p>

{arr.map((item,index)=>(
  <h2 key={index}>{item}</h2>
))}
<p>{isPlaced.toString()}</p>
<p>Placements : {isPlaced ?  "is Placed": "not placed"}</p>

<button onClick={greet}>Click Me</button>
</div>
    
  )
}

export default Child