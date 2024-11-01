import "./cartcard.css"
export default function CartCard({cartitem}){
    return (
        <div className="cart-card">
         <div className="image-cont">
           <img src={cartitem?.image} alt={cartitem?.title} className="imag-sizing"/>
         </div>
         <div className="head1">
           <h4>{cartitem?.title}</h4>
           <p>${cartitem?.price}</p>
           <button className="btn2">Remove From Cart</button>
         </div>
         
        </div>
    )
}