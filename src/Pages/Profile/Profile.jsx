import React, { use } from 'react';
import BackImg from '../../images/seb-unsplash.jpg'
import { Helmet } from 'react-helmet-async';
import { NavLink, useLocation } from 'react-router';
import { AuthContext } from '../../Components/Context/AuthProvider';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Spinner from '../Spinner/Spinner';

const Profile = () => {
    const { user, setUser, loading, updateUserData } = use(AuthContext);
    const location = useLocation();
    const url = `http://localhost:5173/${location.pathname}`
    // console.log(location)


    const handleUpdateProfile = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;

        console.log({ name, photo })

        if(name.trim() === "" && photo.trim() === ""){
            toast.error('please fill name or photo url !!')
            return
        }

        // get profile photo and name
        updateUserData(name, photo)
            .then(() => {
                // Profile updated!
                const updateUser = { ...user, displayName: name, photoURL: photo }
                setUser(updateUser);
                // console.log(result.user)
                toast.success("profile updated successfully !")
            }).catch((error) => {
                // An error occurred
                console.log(error.message)
                toast.warning(error.message)
            });

        e.target.reset()


    }



    return (
        <div className='h-[calc(100vh-276px)] bg-no-repeat bg-cover  bg-center' style={{ backgroundImage: `url(${BackImg})` }}>
            <Helmet>
                <title>profile- Alpha App Store</title>
                <link rel="stylesheet" href={url} />
            </Helmet>
            <div>
                {loading ? (<Spinner></Spinner>) :

                    user ? (<div className="hero py-10 md:py-36 lg:py-10">
                        <div className="lg:hero-content flex-col lg:flex-row">
                            <div className='mr-5'>
                                <img
                                    src={user && user.photoURL}
                                    className="max-w-sm md:h-[310px] rounded-lg shadow-2xl"
                                />
                            </div>
                            <div>
                                <h1 className="text-5xl font-bold text-green-800">{user && user.displayName}</h1>
                                <p className="pb-6 pt-3 text-amber-100">
                                    {user && user.email}
                                </p>
                                {
                                    user && <form onSubmit={handleUpdateProfile} className='grid grid-cols-1'>
                                        <label className="label text-amber-100">Update Name</label>
                                        <input type="text" name='name' className="input mb-4 w-64" placeholder="Your Name" />
                                        <label className="label text-amber-100">Update Photo Url</label>
                                        <input type="text" name='photo' className="input mb-4 w-64" placeholder="Photo URL" />

                                        <button type='submit' className="btn btn-primary w-40">Save Changes</button>
                                        
                                    </form>
                                }
                            </div>
                        </div>
                    </div>) : (<div className='text-center text-2xl md:text-5xl font-medium text-amber-100 pt-24 px-5 md:py-28'>You Have Not Login Yet. Please <NavLink to='/login'><span className='text-blue-600'>Login</span></NavLink></div>)

                }
                    
            </div>
            <ToastContainer />
        </div>
    );
};

export default Profile;