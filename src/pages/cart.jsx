import { useEffect, useState } from "react";
import { useSelector } from "react-redux"

export default function Cart(){
    let [totalCart,setTotalCart] = useState(0);
    let cart = useSelector((state) => {
        return state.cart;
    })
    console.log(cart,totalCart);
    useEffect(() =>{
        setTotalCart(cart.reduce((acc,item) => {
            return acc + item.price;
        },0),[cart]);
    })

   
    
    return(
        <div>
            cart
        </div>
    )
}