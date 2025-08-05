import React, { use, useState } from 'react';
import { NavLink } from 'react-router';
import Image from '/icons.jpeg'
import './Navbar.css'
import { AuthContext } from '../Context/AuthProvider';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Navbar = () => {
    const { user, logout } = use(AuthContext)
    const [hover, setHover] = useState(false)
    // console.log(user)

    const onHover= () => {
        setHover(!hover)
    }


    const handleLogout = () => {
        // console.log('boss is trying to logout')

        logout()
            .then(() => {
                // console.log('logout succes')
                toast.success('You have successfully logOut !!')

            })
            .catch(error => {
                console.log(error.message)
            })
    }


    return (
        <div>
            <div className="navbar md:px-10 lg:px-20 mx-auto shadow-sm h-24 bg-linear-to-t from-sky-400 to-indigo-500">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {/* <li><NavLink to='/'>Home</NavLink></li> */}
                            <li><NavLink to='/'>Apps</NavLink></li>
                            <li><NavLink to='/profile'>My Profile</NavLink></li>
                            <li><NavLink to='/about'>About Us</NavLink></li>
                        </ul>
                    </div>
                    <div className='flex justify-center items-center gap-4'>
                        <div>
                            <img className='size-10' src={Image} alt="" />
                        </div>
                        <div>
                            <a className="text-sm md:text-2xl lg:text-3xl font-extrabold text-red-900">Alpha <span className='text-green-900'>Apps</span></a>
                        </div>

                    </div>
                </div>
                <div className="navbar-center hidden md:flex">
                    <ul className="menu menu-horizontal px-1 space-x-5">
                        {/* <li><NavLink to='/'>Home</NavLink></li> */}
                        <li><NavLink to='/'>Apps</NavLink></li>
                        <li><NavLink to='/profile'>My Profile</NavLink></li>
                        <li><NavLink to='/about'>About Us</NavLink></li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <div className='flex mr-5 gap-5 relative'><h1 className='absolute top-12 md:right-16 md:top-5 lg:top-4 lg:right-20 text-amber-100'>{hover && user ? user.displayName : ""}</h1> {user && <img className='size-14 rounded-full' src={user.photoURL} alt="" onMouseEnter={onHover} onMouseLeave={onHover} />} </div>
                    {
                        user ? <button onClick={handleLogout} className='py-3 px-5 bg-white rounded-lg'>Logout</button> : <NavLink to='/login' className='py-3 px-5 bg-white rounded-lg'>Login</NavLink>
                    }

                </div>
                <ToastContainer></ToastContainer>
            </div>
        </div>
    );
};

export default Navbar;