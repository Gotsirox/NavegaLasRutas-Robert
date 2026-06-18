import React from 'react'
import Itemdetail from './Itemdetail'
import { useParams } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'

function Itemdetailcontainer() {
    const { data, loading, error } = useFetch('https://dummyjson.com/products')
    const { itemId } = useParams()  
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

    const product = data?.products.find(product => product.id === parseInt(itemId))
    

    return (
        <div className="p-4">
            <Itemdetail product={product}/>
        </div>
    )
}

export default Itemdetailcontainer
