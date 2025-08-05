import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import './Rating.css'

const Rating = () => {

    const [ratings, setRatings] = useState(0);
    const [selected, setSelected] = useState(0);

    const handleClick = (id) => {
        console.log(id)
        setRatings(id)
    }

    const handleMouse = (id) => {
        setSelected(id)
    }

    const handleRemove = () => {
        setSelected(ratings)
    }



    return (
        <div>
            <div className='flex items-center gap-3'>
                <p>Give Ratings: </p>
                {
                [1, 2, 3, 4, 5].map((index) => {

                    return <FaStar key={index} className={index <= (selected || ratings) ? "active" : "inactive"} onClick={() => handleClick(index)} onMouseEnter={() => handleMouse(index)} onMouseLeave={() => handleRemove()}></FaStar>
                })
            }
            <p>{ratings}</p>
            </div>
            
        </div>
    );
};

export default Rating;