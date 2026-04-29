import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counterSlice"

/*
    - store.js - keeps track of everything we need for our global state including the state itself and functions used to modify it

    - the store is provided to the entire application so state can always be accessed/modified (hence, "global" state)

    - we use configureStore to set it up, and pass the reducers we get from our slice that we want to utilize in our app

    - your application only needs one store. you can create multiple slices to deal with multiple instances of global state

    - we wrap the App in store in main.jsx to give the whole app access
*/

export const store = configureStore({

    // we can pass as many reducers as we want in here
    // this reducer is keeping track of all the reducers we set up, they all go here
    reducer: {

        // setting up our counter by using our counterReducer from our slice
        counter: counterReducer
    }
})