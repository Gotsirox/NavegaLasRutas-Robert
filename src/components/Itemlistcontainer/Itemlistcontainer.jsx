import Itemlist from "./Itemlist"
import { useState, useEffect } from "react"
import useFetch from "../../hooks/useFetch"
import react from "react"
import { useParams } from 'react-router-dom'

function Itemlistcontainer({ text }) {

    const { data, loading, error } = useFetch('https://dummyjson.com/products')
    const {categoryId} = useParams()
    const filterProducts = categoryId ? data?.products.filter(product => product.category === categoryId) : data?.products
    
    if (loading) {
        return (
            <span className="loading loading-spinner loading-xl"></span>
        )
    }
    if (error) {
        return (
            <p className="text-red-500 text-xl font-bold">{error}</p>
        )
    }
    return (
        <div className="h-full overflow-y-auto pr-2">
            <h2 className="text-2xl font-bold m-2">{text}</h2>
            
            <Itemlist products={filterProducts} />
        </div>
    )
}

export default Itemlistcontainer
