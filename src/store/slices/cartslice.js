import { createSlice } from "@reduxjs/toolkit";

const initialState = []
const cartslice = createSlice({
    name : "cart",
    initialState,
    reducers:{
        addToCart(state,action){
          console.log(action);
          state.push(action.payload);
        },
        removeFromCart(state,action){

        }
    }
})
export const{ addToCart } = cartslice.actions;

export default cartslice.reducer;