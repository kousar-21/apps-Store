import React from 'react';
import Lost from '../../images/error-404.jpg'
import { NavLink } from 'react-router';

const Error = () => {
    return (
        <div>
            <div className='py-10'>
                <div className='flex justify-center items-center'>
                    <img className='h-[400px] w-[600px] rounded-lg' src={Lost} alt="" />
                </div>
                <div className='text-center py-10'>
                    <h1 className='text-3xl text-red-400 font-extrabold pb-5'>404!</h1>
                    <h3 className='text-2xl text-red-400 font-bold'>There Is Nothing Here...</h3>
                </div>

                <NavLink className='flex justify-center items-center' to='/'><button className="btn btn-primary">Back to Home</button></NavLink>
            </div>
        </div>
    );
};

export default Error;