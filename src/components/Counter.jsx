import { useDispatch, useSelector } from "react-redux"
import { increment, decrement, incrementByAmount } from "../features/counterSlice"

const Counter = () => {

    // useSelector - allows us to specify which state we want access to
    const counter = useSelector((state) => state.counter.value)

    // useDispatch() allows us to call our reducer functions by sending (or "dispatching") actions that correspond with the appropriate reducer function
    // dispatch(action(payload))
    const dispatch = useDispatch()

    const amount = 7

    return (
        <>
            <h2>Counter: {counter}</h2>
            <button onClick={() => dispatch(increment())}>Increment</button>
            <button onClick={() => dispatch(decrement())}>Decrement</button>
            <button onClick={() => dispatch(incrementByAmount(amount))}>Increment By {amount}</button>
        </>
    )
}

export default Counter