import Item from "./Item"

function Itemlist({products}) {
    return (
        <div className='flex flex-wrap gap-4 pb-5'>
            {products.map((product) => (
                <Item  key={product.id} {...product}/>
            ))}
        </div>
    )
}

export default Itemlist
