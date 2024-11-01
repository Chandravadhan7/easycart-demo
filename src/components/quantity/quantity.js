import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart ,decrementItemQuantity} from "../../store/slices/cartslice";

export default function Quantity({cartitem}){
    let dispatch = useDispatch();
    let cart = useSelector((state) => {
        return state.cart;
    })
    
    
    const currentItem = cart.find(item => item.id === cartitem.id);
    const quantity = currentItem ? currentItem.quantity : 0;

    function increment() {
        dispatch(addToCart(cartitem));
    }

    function decrement() {
        if (quantity > 1) {
            dispatch(decrementItemQuantity(cartitem)); 
        } else if (quantity === 1) {
            dispatch(removeFromCart(cartitem.id)); 
        }
    }

    return (
        <div>
            <div>
                <button onClick={decrement}>-</button>
                <span>{quantity}</span>
                <button onClick={increment}>+</button>
            </div>
        </div>
    );
}
