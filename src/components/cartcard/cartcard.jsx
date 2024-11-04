import { useDispatch } from "react-redux"
import "./cartcard.css"
import { removeFromCart } from "../../store/slices/cartslice";
import Quantity from "../quantity/quantity";
import Rating from "../rating/rating";
import Icon from "@mdi/react";
import { mdiStar} from "@mdi/js";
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
         <div className="rate">
         <span className="rating1">{cartitem.rating.rate}</span>
          <span><Icon className="classN"  path={mdiStar} size= {0.8} /></span>
          <span className="count">|{cartitem.rating.count} Ratings</span>
          </div>
         <div className="head1">
         <button onClick={handleRemoveFromCart} className="btn2">X</button>
           <h4>{cartitem?.title}</h4>
           <Quantity cartitem={cartitem} />
           
           <p>${cartitem?.price}</p>
         </div>
         
         
        </div>
    )
}