import React, { useState } from 'react'

function FunctionArray() {
  const [Fruit, setFruit] = useState(["Apple", "Banana", "Mango", "Grapes"]);
  return (
    <div>
      <h1>Fruit list </h1>
      {Fruit.map((fruit, index) => {
        return (
        <h3 key={index}>{index + 1}.{fruit}</h3>)
      }
      )}
    </div>
  )
}

export default FunctionArray