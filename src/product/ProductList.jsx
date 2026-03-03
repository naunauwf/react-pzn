import { useState } from "react"
import { useEffect } from "react"
import Product from "./Product"

export default function ProductList(){
    const [products, setProducts] = useState([])
    const [load, setLoad] = useState(false)

    function handleClick(){
        console.info('handle click')
        setLoad(true)
    }

    useEffect(() => {
        console.info('call use effect')

        async function fetchProducts(){
            const response = await fetch('/products.json')
            const data = await response.json()
            setProducts(data)
        }
        
        if(load){
            fetchProducts()
        }

        return () => {
            console.info("Product List Component unmounted")
        }
    },[load])

    return(
        <>
            <h1>product list</h1>
            <button onClick={handleClick}>load products</button>
            {products.map((product) => (
                <Product product={product} key={product.id}/>
            ))}
        </>
    )
}