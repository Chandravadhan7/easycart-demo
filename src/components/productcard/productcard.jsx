import { useDispatch } from "react-redux"
import "./productcard.css"
import { addToCart } from "../../store/slices/cartslice";
export default function ProductCard({product}){
    let dispatch = useDispatch();
    function handleAddToCart(){
        dispatch(addToCart(product));
    }
    return(
        <div className="card">
            <div className="img-container">
            <img src={product?.image} alt={product?.item} className="product-image"/>
            </div>
            <div>
                <h3 className="title">{product?.title}</h3>
            </div>
            <div>
                <button onClick={handleAddToCart} className="btn">Add To Cart</button>
            </div>
        </div>
    )
}