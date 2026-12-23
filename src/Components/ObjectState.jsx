import React, { useState } from 'react'

function ObjectState() {

    const[user , setUser] = useState({
        name : "Krish",
        age : 20,
        city : "Parasi",
        rollno : 5
    })

     function updateName(){
       setUser({ ...user,
        name : "ram"
       })
    }
   
  return (
    <div>
        <h1>Display The Profile</h1>
         <h2>Name : {user.name}</h2>
         <h2>Age : {user.age}</h2>
         <h2>City : {user.city}</h2>
         
    <button onClick={updateName}>update</button>
    </div>
  )
}

export default ObjectState