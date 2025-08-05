import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';


import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Slider = ({ data }) => {
    const banner = data;
    const items = banner.filter((item) => item.year === 2025)
    // console.log(banner)
    return (
        <div>
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3500 }}
                loop={true} >
                {
                    items.map((item)=> (
                        <SwiperSlide key={item.id}>
                            <div className='h-full bg-center bg-cover' >
                                <div className='flex justify-center items-center py-20'>
                                    <div>

                                        <img className='size-72 rounded-lg' src={item.thumbnail} alt="" />
                                        <div>
                                            <p className='text-white text-center text-lg'>{item.name}</p>
                                        </div>


                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>
    );
};

export default Slider;

// style={{
//     backgroundImage:`url(${item.banner})`
// }}