import { useDispatch, useSelector } from "react-redux"
import "./productcard.css"
import { addToCart } from "../../store/slices/cartslice";
import { useNavigate } from "react-router-dom";
import Rating from "../rating/rating";
import Icon from "@mdi/react";
import { mdiStar} from "@mdi/js";
export default function ProductCard({product}){
    let navigate = useNavigate();
    let dispatch = useDispatch();
    let cart = useSelector((state) => {
        return state.cart;
    })
    function handleAddToCart(){
        dispatch(addToCart(product));
    }
    
    return(
        <div className="card">
            <div className="img-container">
            <img src={product?.image} alt={product?.item} className="product-image"/>
            </div>
            <div className="rating21">
                <div style={{fontWeight:"bolder"}}>{product?.rating.rate}</div>
                <div><Icon className="classN"  path={mdiStar} size= {0.8} /></div>
                <div>| {product?.rating.count} </div>
             </div>
            <div className="contents1">
                <div className="cat">{product?.category}</div>
                <div className="title">{product?.title}</div>
                {/* <Rating rating={product.rating.rate} maxRating={5} size={1} /> */}
                <div className="prce">Rs.{product?.price}</div>
            </div>
            
            {/* <div>
                <button onClick={() => {
                        cart.some(item => item.id === product.id)
                            ? navigate("/cart")
                            : handleAddToCart();
                    }} className="btn">
                   { cart.some(item=> item.id === product.id)? 'Go To Cart':'Add To Cart'}   
                </button>
            </div> */}
        </div>
    )
}