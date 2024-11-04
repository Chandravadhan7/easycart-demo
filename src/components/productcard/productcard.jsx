import { useDispatch, useSelector } from "react-redux"
import "./productcard.css"
import { addToCart } from "../../store/slices/cartslice";
import { useNavigate } from "react-router-dom";
import Rating from "../rating/rating";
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
            <div>
                <h4 className="title">{product?.title}</h4>
                <Rating rating={product.rating.rate} maxRating={5} size={1} />
            </div>
            
            <div>
                <button onClick={() => {
                        cart.some(item => item.id === product.id)
                            ? navigate("/cart")
                            : handleAddToCart();
                    }} className="btn">
                   { cart.some(item=> item.id === product.id)? 'Go To Cart':'Add To Cart'}   
                </button>
            </div>
        </div>
    )
}