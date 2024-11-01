import { useEffect, useState } from "react";
import { useSelector } from "react-redux"
import CartCard from "../components/cartcard/cartcard";
import "./cart.css"
import {Link} from "react-router-dom"
export default function Cart(){
    let [totalCart,setTotalCart] = useState(0);
    let cart = useSelector((state) => {
        return state.cart;
    })
    console.log(cart,totalCart);
    
    useEffect(() => {
        // Calculate the total amount considering item prices and their quantities
        const total = cart.reduce((acc, item) => {
            return acc + item.price * item.quantity; // Multiply price by quantity
        }, 0);
        setTotalCart(total);
    }, [cart]);

   
    if(cart && cart.length > 0){
      return(
        <div className="cart-page">
          <div className="cart-page1">
            {cart.map((cartitem) => {
              return(<CartCard cartitem={cartitem}/>)
            })
            }

         </div>
         <div className="cart-page2">
            <h3>Cart summary</h3>
            <h4>Total items:{cart.reduce((acc, item) => acc + item.quantity, 0)}</h4>
            <h4>Total amount: {totalCart}</h4>
            <button className="btn1">Place an Order</button>
         </div>
         </div>
     )
    }else{
        return(
        <div>
            <h1>Your Cart is Empty</h1>
            <Link to={"/"}><button className="btn1">Shop now</button></Link>
        </div>
        )
    }
}