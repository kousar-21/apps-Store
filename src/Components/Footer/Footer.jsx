import React from 'react';
import Image from '/icons.jpeg'
import { FaFacebookSquare, FaLinkedin } from 'react-icons/fa';
import { FaInstagram, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
    return (
        <div className="bg-linear-to-t from-indigo-500 to-sky-400 grid lg:grid-cols-9 md:grid-cols-6 grid-cols-1 md:px-10 lg:px-20">
            <div className='md:col-span-2 lg:col-span-3 py-10'>

                <div className='flex gap-5 justify-center md:justify-start md:gap-0 md:flex-col'>
                    <div className='mb-5'>
                        <img className='size-10' src={Image} alt="" />
                    </div>
                    <div className=''>
                        <a className="text-3xl font-extrabold text-red-900">Alpha <span className='text-green-900'>Apps</span></a>
                    </div>
                </div>

            </div>
            <div className='md:col-span-2 lg:col-span-3 text-center py-10'>
                <a href=""><p className="hover:text-emerald-50 mb-3">Terms of Service</p></a>
                <a href=""><p className="hover:text-emerald-50 mb-3">Privacy Policy</p></a>
                <a href=""><p className="hover:text-emerald-50">Developer Resources</p></a>
            </div>
            <div className='md:col-span-2 lg:col-span-3 text-center py-10 space-y-3'>
                <p>Follow Us</p>
                <div className='border border-b-2'></div>
                <div className='flex px-28 md:px-8 lg:px-32 space-x-5'>
                    <a href="https://www.facebook.com/" target="_blank"><FaFacebookSquare className='text-blue-950' size={35} /></a>
                    <a href="https://www.instagram.com/" target="_blank"><FaInstagram className='text-red-400' size={35} /></a>
                    <a href="https://www.linkedin.com/" target="_blank"><FaLinkedin className='text-blue-950' size={35} /></a>
                    <a href="https://x.com/" target="_blank"><FaXTwitter size={35} /></a>
                </div>
            </div>
        </div>
    );
};

export default Footer;