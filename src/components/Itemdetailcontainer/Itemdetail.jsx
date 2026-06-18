import Itemcount from './Itemcount'
import {useRef} from 'react'

function Itemdetail({product}) {
    const modalRef = useRef(null)
    const handleOnAdd = () => {
        modalRef.current.showModal()
    }
    return (
        <>
            <div className="card lg:card-side bg-base-100">
                <figure>
                    <img
                        src={product?.images[0]}
                        alt="Album" />
                </figure>
                <div className="card-body bg-[#021431]">
                    <h2 className="card-title text-4xl font-light text-[#ffffff]">{product?.title}</h2>
                    <p className="text-xl text-[#ffffff]">{product?.description}</p>
                    <p className="text-3xl font-bold text-[#ffffff]">$ {product?.price}</p>
                    <div className="card-actions">
                        <Itemcount onAdd={handleOnAdd}/>
                    </div>
                </div>
            </div>
            <dialog  ref={modalRef} className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Producto agregado</h3>
                    <p className="py-4">Press ESC key or click the button below to close</p>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn">Close</button>
                        </form>
                    </div>
                </div>
            </dialog>
        </>
    )
}

export default Itemdetail
