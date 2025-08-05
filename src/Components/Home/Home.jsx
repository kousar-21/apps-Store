import React from 'react';
import BackImg from '../../images/seb-unsplash.jpg'
import { NavLink } from 'react-router';

const Home = () => {
    return (
        <div className='h-[calc(100vh-276px)] bg-no-repeat bg-cover  bg-center' style={{ backgroundImage: `url(${BackImg})` }}>
            <div className='flex justify-center items-center'>
                <div className='py-28 text-center text-white space-y-3'>
                    <h1 className='text-5xl font-extrabold text-green-700'>Welcome To My Dynamic And Fabulous Apps Store </h1>
                    <p className='text-2xl font-bold text-red-900'>Here You can Download Some Awesome App.You are Surely Going to Enjoy this Beautiful Journey.</p>
                    <h3>Let's Pay a Visit to our Apps</h3>
                    <button className="btn btn-error"><NavLink to='/apps'>All Apps</NavLink></button>
                </div>
            </div>
        </div>
    );
};

export default Home;