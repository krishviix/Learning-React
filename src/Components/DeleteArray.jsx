import React, { useState } from 'react'

function DeleteArray() {
    const [fruits , setFruits] = useState(["apple","banana","Orange"])

    function deleteFruit(indexToDelete){
        const updatedFruits = fruits.filter(
            (fruit, index)=>index !==indexToDelete
        )
        setFruits(updatedFruits)
    }
  return (
    <div>
        <h1>Delete the fruit</h1>
        {fruits.map((fruit , index)=>(
            <div key={index}>
                <span>{fruit}</span>
                <button onClick={()=>deleteFruit(index)}>delete</button>
                </div>
        ))}
    </div>
  )
}

export default DeleteArray