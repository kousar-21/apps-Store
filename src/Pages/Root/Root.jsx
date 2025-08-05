import React, { Suspense } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import Footer from '../../Components/Footer/Footer';
import { Outlet, useNavigation } from 'react-router';
import Spinner from '../Spinner/Spinner';

const Root = () => {
    const navigation = useNavigation();
    // console.log(navigation)
    return (
        <div className=''>
            <Navbar></Navbar>
            <div className='bg-linear-to-b from-sky-200 to-blue-100'>
                {
                    navigation.state === 'loading' ? <Spinner></Spinner> : <Outlet></Outlet>
                }
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Root;