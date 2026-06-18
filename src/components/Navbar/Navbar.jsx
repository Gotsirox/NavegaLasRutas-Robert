import React from 'react'
import logo from '../../assets/logo.svg'
import CartWidget from './CartWidget'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className="navbar bg-neutral shadow-sm">
            <div className="flex-none">
                <Link to="/">
                    <img src={logo} alt="E-commerce" className='h-10' style={{ borderRadius: '10%' }} />
                </Link>
            </div>
            <div className='flex-1'>
                <a className=' bg-neutral text-xl text-white normal-case'>
                    Box-Commerce
                </a>
            </div>
            <div className="flex-none">
                <CartWidget />
            </div>
        </div>
    )
}

export default Navbar
