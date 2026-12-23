
import { useState } from 'react'

function ListButtonHandling() {
    const [fruits, setFruits] = useState([])
    const [newFruit, setNewFruit] = useState("")

    function addFruit() {
        // Check if input is empty
        if (newFruit.trim() === "") return;

        // Add new fruit to the array
        setFruits([...fruits, newFruit])

        // Clear input
        setNewFruit("")
    }

    return (
        <div>
            <h2>Add the fruit</h2>

            <input
                type="text"
                value={newFruit}
                onChange={(e) => setNewFruit(e.target.value)}
                 onKeyDown={(e) => {
                    if (e.key === "Enter") addFruit();
                }}
                placeholder="Enter the fruit"
            />

            <button onClick={addFruit}>
                Add Fruit
            </button>

            {fruits.map((fruit, index) => (
                <h3 key={index}>{index+1}.{fruit}</h3>
            ))}
        </div>
    )
}

export default ListButtonHandling
