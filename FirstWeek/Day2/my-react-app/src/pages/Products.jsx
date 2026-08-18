import { useEffect, useState } from "react";
import ProductCard from "../components/reuseable/ProductCard";
import "../components/reuseable/ProductCard.css";
export default function Products() {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch("https://dummyjson.com/products")
                const data = await response.json()
                setProducts(data.products)
                console.log(data.products)

            } catch (err) {
                console.log(err)
            }
        }
        fetchData();
    }, [])
    return (
        <>
            <h1>This is Products</h1>
            {products.length > 0 && (
                <div className="product-container">
                    {products.map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
            )}
        </>
    )
}