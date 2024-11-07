import { useSelector } from "react-redux"
import WishListCart from "../components/wishlistCart/wishlistCard";
import "./wishlist.css"

export default function Wishlist(){
    let wishlist = useSelector((state) => {
        return state.wishlist;
    })
    if(wishlist && wishlist.length >0){
       return(
         <div className="wish">
            {
                wishlist.map((item) => {
                    return(<WishListCart wishlistcart={item}/>)
                })
            }
        </div>
       )
    }else{
        return(
            <div>
                nothing to show
            </div>
        )
    }
}