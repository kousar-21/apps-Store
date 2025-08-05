import React from 'react';
import { useLoaderData, useLocation } from 'react-router';
import Slider from '../Slider/Slider';
import BackImg from '../../images/seb-unsplash.jpg'
import TrendingApps from '../Trending/TrendingApps';
import Productivity from '../Productivity/Productivity';
import Health from '../Health/Health';
import Education from '../Education/Education';
import Gaming from '../Gaming/Gaming';
import { Helmet } from 'react-helmet-async';

const Apps = () => {
    const data = useLoaderData();
    const location = useLocation();
    const url = `http://localhost:5173/${location.pathname}`

    return (
        <div>
            <Helmet>
                <title>Dynamic Apps- Alpha App Store</title>
                <link rel="stylesheet" href={url} />
            </Helmet>
            <div className='h-[500px] bg-no-repeat bg-cover  bg-center' style={{ backgroundImage: `url(${BackImg})` }}>
                <Slider data={data}></Slider>
            </div>
            <div>
                <h1 className='text-3xl font-bold pt-10 pl-10 hover:translate-x-5 transform hover:text-green-900'>Trending Apps {'>'} </h1>
                <TrendingApps data={data}></TrendingApps>
            </div>
            <div>
                <h1 className='text-3xl font-bold pt-10 pl-10 hover:translate-x-5 transform hover:text-green-900'>Productivity Apps {'>'}</h1>
                <Productivity data={data}></Productivity>
            </div>
            <div>
                <h1 className='text-3xl font-bold pt-10 pl-10 hover:translate-x-5 transform hover:text-green-900'>Health Apps {'>'}</h1>
                <Health data={data}></Health>
            </div>
            <div>
                <h1 className='text-3xl font-bold pt-10 pl-10 hover:translate-x-5 transform hover:text-green-900'>Education Apps {'>'}</h1>
                <Education data={data}></Education>
            </div>
            <div>
                <h1 className='text-3xl font-bold pt-10 pl-10 hover:translate-x-5 transform hover:text-green-900'>Gaming Apps {'>'}</h1>
                <Gaming data={data}></Gaming>
            </div>
        </div>
    );
};

export default Apps;