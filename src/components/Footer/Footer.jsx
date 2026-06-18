import React from 'react'
import { Youtube ,TwitterX , Instagram} from '@boxicons/react'
import logo from '../../assets/logo.svg'


function Footer() {
    return (
        <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
            <aside>
                <img src={logo} alt="E-commerce" className='h-11 w-auto' style={{ borderRadius: '10%' }}/>
                <p>
                    Box-Commerce Industries Ltd.
                    <br />
                    Copyright @{new Date().getFullYear()} - All rights reserved
                </p>
            </aside>
            <nav>
                <h6 className="footer-title">Social</h6>
                <div className="grid grid-flow-col gap-4">
                    <a href='https://www.youtube.com' target='_blank'>
                        <Youtube/>
                    </a>
                    <a href='https://www.twitter.com' target='_blank'>
                        <TwitterX/>
                    </a>
                    <a href='https://www.instagram.com' target='_blank'>
                        <Instagram/>
                    </a>
                </div>
            </nav>
        </footer>
    )
}

export default Footer
