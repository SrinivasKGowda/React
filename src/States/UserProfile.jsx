import React, { useState } from 'react'
import "./new.css"

const userProfile = () => {
  let[name,setName]=useState("Srini");
   let[designation,setDesignation]=useState("Developer");
    let[location,setLocation]=useState("Bengaluru");
    let update=()=>{
      setName("Pavan");
      setDesignation("Test Engineer");
      setLocation("Hydrabad");
    }
  return (
    <div className='user'>
      <h2> User Profile</h2>
      <p> Name : {name}</p>
      <p> Designation : {designation}</p>
      <p> Location : {location}</p>
      <button onClick={update}>Update User</button>
      </div>
  )
}

export default userProfile