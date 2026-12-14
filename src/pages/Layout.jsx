import { Outlet, Link } from 'react-router-dom';
import React, { useState } from 'react';

export default function Layout()
{
    const [isOpen, setIsOpen] = useState(false);

    return(
        <>
            <nav className = {isOpen ? "isOpen" : ""}>
                <button onClick = {() => setIsOpen(!isOpen)}>&#8801;</button>

                <ul>
                    <li className='nav-item'>
                        <Link to = "/">Home</Link>
                    </li>
                    <li className='nav-item'>
                        <Link to = "/about">About Us</Link>
                    </li>
                    <li className='nav-item'>
                        <Link to = "/specials">Specials</Link>
                    </li>
                </ul>
            </nav>
            <Outlet/>
        </>
    );
}