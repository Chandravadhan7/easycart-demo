import { createSlice } from "@reduxjs/toolkit";

const initialState = []
const cartslice = createSlice({
    name : "cart",
    initialState,
    reducers:{
        addToCart(state,action){
          // console.log(action);
          // state.push(action.payload);
          const existingItem = state.find(item => item.id === action.payload.id);
          if (existingItem) {
              existingItem.quantity += 1; 
          } else {
              state.push({ ...action.payload, quantity: 1 }); 
          }
        },
        removeFromCart(state,action){
          return state.filter((item) => item.id !== action.payload);
        },
        decrementItemQuantity(state, action) {
          const existingItem = state.find(item => item.id === action.payload.id);
          if (existingItem) {
              existingItem.quantity -= 1; 
              if (existingItem.quantity === 0) {
                  return state.filter(item => item.id !== action.payload.id); 
              }
          }
      }

    }
})
export const{ addToCart,removeFromCart,decrementItemQuantity } = cartslice.actions;

export default cartslice.reducer;