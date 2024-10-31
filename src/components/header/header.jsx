import "./header.css"
import {Link} from "react-router-dom"
export default function Header(){
    return(
        <div className="com">
            
            <div className="heading">
                <h1>EasyCART</h1>
            </div>
             <div className="contents">
                    <div className="contents-li"><Link to={"/"}>
                    Home
                    </Link></div>
                    <div className="contents-li"><Link to={"/cart"}>Cart</Link></div>
                    <div className="contents-li"><Link to={"/wishlist"}>wishlist</Link></div>
                    <div className="contents-li"><Link to={"/profile"}>profile</Link></div>
                
            </div>
            
        </div>
    )
}