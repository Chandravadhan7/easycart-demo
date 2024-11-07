import { createSlice } from "@reduxjs/toolkit";
 
let initialState = [];
let wishlistSlice = createSlice({
    name :"wishlist",
    initialState,
    reducers:{
        addToWishlist(state,action){
           console.log(action.type);
           const index = state.findIndex((item) => item.id === action.payload.id);
           if(index === -1){
            state.push(action.payload);
           }
        },
        removeFromWishList(state,action){
          return state.filter((id) => id === action.payload.id)
        }
    }
})

export const {addToWishlist,removeFromWishList} = wishlistSlice.actions;

export default wishlistSlice.reducer;