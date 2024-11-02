import { useDispatch } from "react-redux"
import "./cartcard.css"
import { removeFromCart } from "../../store/slices/cartslice";
import Quantity from "../quantity/quantity";
import Rating from "../rating/rating";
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
         <button onClick={handleRemoveFromCart} className="btn2">X</button>
           <h4>{cartitem?.title}</h4>
           <Quantity cartitem={cartitem} />
           <Rating rating={cartitem.rating.rate} maxRating={5} size={1}/>
           <p>${cartitem?.price}</p>
         </div>
         
         
        </div>
    )
}