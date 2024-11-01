import { useDispatch } from "react-redux"
import "./cartcard.css"
import { removeFromCart } from "../../store/slices/cartslice";
export default function CartCard({cartitem}){
  let dispatch = useDispatch();
  function handleRemoveFromCart(){
    dispatch(removeFromCart(cartitem.id))
  }
    return (
        <div className="cart-card">
         <div className="image-cont">
           <img src={cartitem?.image} alt={cartitem?.title} className="imag-sizing"/>
         </div>
         <div className="head1">
           <h4>{cartitem?.title}</h4>
           <p>${cartitem?.price}</p>
           <button onClick={handleRemoveFromCart} className="btn2">Remove From Cart</button>
         </div>
         
        </div>
    )
}