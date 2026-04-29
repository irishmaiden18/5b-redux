import { useDispatch, useSelector } from "react-redux"
import { addNumber } from "../features/counterSlice"

const Numbers = () => {

    const numbers = useSelector((state) => state.counter.numbers)

    const dispatch = useDispatch()

    const handleAddRandom = () => {
        // generate a random number between 1 and 100
        const random = Math.ceil(Math.random() * 100)

        // add that number to our list
        dispatch(addNumber(random))

    }

    return (
        <>
            <h2>Numbers: </h2>
            <ul>
                {/* our numbers */}
                {numbers.map((num) => (
                    <li>
                        {num}
                    </li>
                ))}
            </ul>
            <button onClick={handleAddRandom}>Add Number</button>
        </>
    )
}

export default Numbers