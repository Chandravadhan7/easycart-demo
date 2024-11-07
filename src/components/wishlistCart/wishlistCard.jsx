import "./wishlistCart.css"
import Icon from "@mdi/react";
import { mdiStar} from "@mdi/js";
export default function WishListCart({wishlistcart}){
    return(<div className="wishcard">
         <div className="containimage">
            <img src={wishlistcart?.image} alt={wishlistcart?.title} className="imge"/>
         </div>
         <div className="rating21">
                <div style={{fontWeight:"bolder"}}>{wishlistcart?.rating.rate}</div>
                <div><Icon className="classN"  path={mdiStar} size= {0.8} /></div>
                <div>| {wishlistcart?.rating.count} </div>
             </div>
            <div className="contents1">
                <div className="cat">{wishlistcart?.category}</div>
                <div className="title">{wishlistcart?.title}</div>
                {/* <Rating rating={wishlistcart.rating.rate} maxRating={5} size={1} /> */}
                <div className="prce">Rs.{wishlistcart?.price}</div>
            </div>
    </div>
    )
}