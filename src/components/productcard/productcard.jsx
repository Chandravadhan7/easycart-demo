import "./productcard.css"
export default function ProductCard({product}){
    return(
        <div className="card">
            <div className="img-container">
            <img src={product?.image} alt={product?.item} className="product-image"/>
            </div>
            <div>
                <h3 className="title">{product?.title}</h3>
            </div>
            <div>
                <button className="btn">Add To Cart</button>
            </div>
        </div>
    )
}