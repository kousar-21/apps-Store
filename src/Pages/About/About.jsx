import React from 'react';
import BackImg from '../../images/seb-unsplash.jpg'
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router';

const About = () => {
    const location = useLocation();
    const url = `http://localhost:5173/${location.pathname}`
    return (
        <div className='h-[calc(100vh-276px)] bg-no-repeat bg-cover  bg-center' style={{ backgroundImage: `url(${BackImg})` }}>
            <Helmet>
                <title>About- Alpha App Store</title>
                <link rel="stylesheet" href={url} />
            </Helmet>
            <p className='flex justify-center items-center text-center text-2xl text-white md:py-28 px-16'>The Alpha App Store is a digital distribution platform for apps on iOS, iPadOS, watchOS, tvOS, VisionOS devices, Android, Personal Computer And Laptop. It's managed by Alpha Apps Ltd. and allows users to browse, download, and update apps developed for Apple's platforms. The store emphasizes safety, security, and privacy, with a dedicated team reviewing apps and removing objectionable content. </p>
        </div>
    );
};

export default About;