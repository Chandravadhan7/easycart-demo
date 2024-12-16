import { useEffect } from "react";
import { useState } from "react";
import {useParams,useNavigate} from "react-router-dom";
import Icon from "@mdi/react";
import { mdiStar} from "@mdi/js";
import "./details.css"
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/slices/cartslice";
import { addToWishlist, removeFromWishList } from "../store/slices/wishlistSlice";

export default function Details(){
    let [productDetails,setProductDetails] = useState(null);
    let cart = useSelector((state) => {return state.cart});
    let wishlist = useSelector((state) =>{return state.wishlist});
    const param = useParams();
    console.log(param.id);
    useEffect(() => {
        const getProductDetails = () =>{
            fetch(`https://fakestoreapi.com/products/${param.id}`)
            .then((Response) => {
                return Response.json();
            })
            .then((Response) => {
                console.log(Response);
                setProductDetails(Response);
            })
        };
        getProductDetails();
    },[])
    let navigate = useNavigate();
    let dispatch = useDispatch();
    function handleAddToCart(){
       dispatch(addToCart(productDetails));
    }
    function handleAddToWishlist(){
        dispatch(addToWishlist(productDetails));
    }
    function handleRemoveFromWishlist(){
        dispatch(removeFromWishList(productDetails.id));
    }
    if (!productDetails) {
        return <div>Loading...</div>;
    }
    
    return(
        <div className="dtls">
           <div className="s1">
            <div className="imconta">
            <img src={productDetails?.image}/>
            </div>
            </div> 
            <div className="s2">
             <div className="ctry">{productDetails?.category}</div>
             <div className="ttl">{productDetails?.title}</div>
             <div className="rating2">
                <div style={{fontWeight:"bolder"}}>{productDetails?.rating.rate}</div>
                <div><Icon className="classN"  path={mdiStar} size= {0.8} /></div>
                <div>| {productDetails?.rating.count} Ratings</div>
             </div>
             <div className="money">₹{productDetails?.price}</div>
             <div className="tax">inclusive of all taxes</div>
             <div className="butns">
                <button onClick={() =>{cart.some(item => item.id === productDetails.id) ? navigate('/cart'):handleAddToCart()}} className="btn">
                    {cart.some(item => item.id === productDetails.id)?'Go To Cart':'Add To Cart'}
                </button>
                <button onClick={() =>{wishlist.some(item => item.id === productDetails.id)?handleRemoveFromWishlist():handleAddToWishlist()}} className="btn123">
                    {wishlist.some(item => item.id === productDetails.id)?'Wishlisted':'wishlist'}</button>
            </div>
            </div>
        </div>
    )
}