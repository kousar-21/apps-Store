import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa6';
import { IoMdDownload } from 'react-icons/io';
import { useLoaderData, useLocation, useParams } from 'react-router';
import Rating from '../Rating/Rating';
import { Helmet } from 'react-helmet-async';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const AppDetails = () => {

    const [ratings, setRatings] = useState(0);
    const [newRating, setNewRating] = useState(0);
    const [click, setClick] = useState(false);
    const [ready, setReady] = useState(false);
    const [message, setMessage] = useState('');

    const location = useLocation();
    const url = `http://localhost:5173/${location.pathname}`

    const { id } = useParams();
    const data = useLoaderData();
    const selectedApp = data.find((app) => app.id == id)
    // console.log(id, selectedApp);

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const handleInstall = () => {
        setClick(true);
        setReady(!ready)
        if (ready) {

            toast.success('App successfully uninstall !!')
        }
        else toast.success('App successfully Install !!')

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const text = e.target.text.value;
        // console.log('submitted clicked')
        //  console.log("Submitted rating:", ratings);
        if (!click) {
            toast.error("Please install first !!")
            return;
            // setMessage(text)
            // setNewRating(ratings)
            // toast.success('Review Added successfully !!')
        }
        if (text.trim() === "" && ratings <= 0) {
            toast.error("Please fillup Review and Ratings first !")
            return;
        }
        if (click) {
            setMessage(text)
            setNewRating(ratings)
            toast.success('Review Added successfully !!')
            // toast.error("Please install first !!")
            // return;
        }


        e.target.reset()
        setRatings(0)

    }




    return (
        <div>
            <Helmet>
                <title>App Details- Alpha App Store</title>
                <link rel="stylesheet" href={url} />
            </Helmet>
            {/* upper part */}
            <div className='bg-linear-to-b from-sky-200 to-blue-200 py-10 px-3 md:px-10'>
                <div className='bg-linear-to-b from-sky-200 to-blue-200 py-10 px-5 md:px-16 rounded-2xl shadow-2xl'>

                    <div className="card md:card-side">
                        <div className='py-10 px-5 md:px-0'>
                            <img
                                src={selectedApp.thumbnail}
                                alt="Apps"
                                className="h-[250px] w-[300px] rounded-xl" />
                        </div>
                        <div className="card-body md:py-10">
                            <h2 className="card-title text-2xl">{selectedApp.name}</h2>
                            <p>{selectedApp.developer}</p>
                            <div className='flex space-x-3 mt-5 md:mt-0'>
                                <h2 className='flex justify-center items-center gap-3 text-lg'>{selectedApp.rating} <FaStar className='text-orange-500' size={20} /></h2>
                                <h1>|</h1>
                                <h2 className='flex justify-center items-center gap-3 text-lg'>{selectedApp.downloads} <IoMdDownload className='text-blue-800' size={25} /></h2>
                                <h1>|</h1>
                                <h2 className='flex justify-center items-center text-lg'>{selectedApp.category}</h2>

                            </div>
                            <div className='justify-start py-4'>
                                <button onClick={handleInstall} className="btn btn-primary px-10">{ready ? 'UnInstall' : 'Install'}</button>
                            </div>
                        </div>
                    </div>

                    {/* middle part : banner, description, rewiew, feature*/}
                    <div>
                        <div>
                            <img className='border rounded-2xl w-[1313px] h-[680px]' src={selectedApp.banner} alt="" />
                        </div>
                        <div className='mt-10'>
                            <h1 className="underline py-5">Description:</h1>
                            <h1>{selectedApp.description}</h1>
                        </div>
                        <div>
                            <h1 className="underline py-5">Features:</h1>
                            <ul className='list-disc pl-10'>
                                {
                                    selectedApp.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))
                                }
                            </ul>
                        </div>
                        <div>
                            <h1 className="underline py-5">Reviews:</h1>
                            {
                                selectedApp.reviews.map((review, index) => (
                                    <div key={index}>
                                        <h1 className='text-3xl font-bold'>{review.user}</h1>
                                        <h3 className='flex items-center gap-3 text-2xl'>{review.rating} <FaStar className='text-orange-500' size={20} /></h3>
                                        <p>{review.comment}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>

                    <div className='pt-5'>

                        {
                            (newRating > 0 || message) && (
                                <div>
                                    <h1 className='underline'>Your Review : </h1>
                                    {newRating > 0 && (<h3 className='flex items-center gap-3 pt-3'>{newRating} <FaStar className='text-orange-500' size={20} /></h3>)}
                                    {
                                        message && (<h1 className='text-md font-medium pt-3'>{message}</h1>)

                                    }
                                </div>)

                        }

                        {/* {newRating > 0 ? <div>
                            <h1 className='underline'>Your Review : </h1>
                            <h3 className='flex items-center gap-3 pt-3'>{newRating} <FaStar className='text-orange-500' size={20} /></h3>
                            <h1 className='text-md font-medium pt-3'>{message}</h1>
                        </div> : message && <div>
                            <h1 className='underline'>Your Review : </h1>
                            <h1 className='text-md font-medium pt-3'>{message}</h1>
                        </div>
                        } */}

                    </div>

                    {/* lower part */}
                    <div className='my-10'>
                        <h1 className="underline pb-2">Please Give us Review and Rating:</h1>
                        <form onSubmit={handleSubmit}>

                            <textarea className='bg-white w-[250px] h-[100px] md:w-[500px] md:h-[150px] rounded-lg' name="text" id=""></textarea>

                            {/* <Rating></Rating> */}
                            <div className='pt-5'>
                                <div className="rating rating-xl">
                                    {
                                        [1, 2, 3, 4, 5].map((star, index) => (
                                            <input key={index} type="radio" name="rating-9" className="mask mask-star-2 bg-orange-400" aria-label={`${star} star`} onChange={() => setRatings(star)} />

                                        ))
                                    }

                                </div>
                            </div>
                            <button className='btn btn-primary mt-5' type='submit'>Submit Review</button>
                        </form>
                        <div>
                            <ToastContainer></ToastContainer>
                        </div>
                    </div>

                </div>


            </div>


        </div>
    );
};

export default AppDetails;