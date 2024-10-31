import { useEffect } from "react";
import { useState } from "react"
import ProductCard from "../components/productcard/productcard";
import "./home.css"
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
                <ProductCard product={items}/>
                </div>)
                
            })}
           
        </div>
    )
}