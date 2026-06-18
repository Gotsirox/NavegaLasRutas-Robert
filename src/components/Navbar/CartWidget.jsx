import React from 'react'
import { Cart } from '@boxicons/react'

function CartWidget() {
    return (
        <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button">
                <div className="indicator">
                    <Cart className='btn btn-sm ' fill="#000000" />
                </div>
            </div>
            <div
                tabIndex={0}
                className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52  shadow-xl">
                <div className="card-body">
                    <span className="text-lg font-bold">Items</span>
                    <span className="text-md">1 item</span>
                    <span className="text-md">2 item</span>
                    <span className="text-md">3 item</span>
                    <span className="text-info">Subtotal: $999</span>
                    <div className="card-actions">
                        <button className="btn  bg-black btn-block text-white">View cart</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartWidget
