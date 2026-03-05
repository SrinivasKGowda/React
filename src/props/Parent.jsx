import React from 'react'
import Child from './Child';


const Parent = () => {

  let surname=" Srini Gowda";
  let land=150;
  let arr=["Srini","pavan","Abhi"];
  let obj = {
    name1:"srini",
    age:24,
    place:"Tumkur"
  }
  let isPlaced=true;

  let greet= ()=>{
    alert("Hello Srini")

  }
  
  return (
    // <div>Parent</div>
    <Child name={surname} 
    property={land} 
     detalis={obj} 
     arr={arr} 
     isPlaced={isPlaced}
     greet={greet}
     />
  )
}

export default Parent
