import { useEffect } from "react";
import { useState } from "react"
import ProductCard from "../components/productcard/productcard";
import "./home.css"
import {Link} from "react-router-dom"
export default function Home(){
    let [product,setProduct] = useState([]);
    useEffect(function(){
        fetch("https://fakestoreapi.com/products")
        .then((response) =>{
            return response.json();
        }).then((response) =>{
            console.log(response);
            setProduct(response);
        })
    },[])
    return(
        <div className="cards">
            {product.map((items) =>{
                return( 
                <div className="productitem">
                <Link to= {`/product/${items.id}`} style={{textDecoration:"none"}}><ProductCard product={items}/></Link>
                </div>)
                
            })}
           
        </div>
    )
}