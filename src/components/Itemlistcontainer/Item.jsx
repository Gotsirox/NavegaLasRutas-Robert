import {Link} from 'react-router-dom'

function Item({id,title,price,images,description}) {
    return (
        <div className="card bg-[#F2F7FE] w-76 shadow-sm">
            <figure className="px-10 pt-10">
                <img
                    src={images[0] || "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"}
                    alt={title}
                    className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{title}</h2>
                <p>{description}</p>
                <p className="text-2xl font-bold">${price}</p>
                <div className="card-actions">
                    <button className="btn btn-primary">Buy Now</button>
                    <Link to={`/item/${id}`} className="btn btn-ghost">
                        Details
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Item
