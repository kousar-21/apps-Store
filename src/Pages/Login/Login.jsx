import React, { use } from 'react';
import BackImg from '../../images/seb-unsplash.jpg'
import { NavLink, useLocation, useNavigate } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { AuthContext } from '../../Components/Context/AuthProvider';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
    const { signInUser, setUser, googleSignIn } = use(AuthContext);
    const location = useLocation();
    const url = `http://localhost:5173/${location.pathname}`
    const navigate = useNavigate();
    console.log(location)


    const handleLoginSubmit = (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;

        // console.log(email, password)

        if (password.length < 6) {
            toast.warning("Password Length must be at least 6 character !");
            return
        }
        if (!/[a-z]/.test(password)) {
            toast.warning("Must have a Lowercase letter in the password   !");
            return
        }
        if (!/[A-Z]/.test(password)) {
            toast.warning("Must have an Uppercase letter in the password  !");
            return
        }

        signInUser(email, password)
            .then(result => {
                const userData = result.user
                // console.log(userData)
                // setUser(userData)
                toast.success('You have successfully login !!')
                setTimeout(() => {
                    navigate(`${location.state ? location.state : '/'}`)
                }, 2000);

                setUser(userData)

            })
            .catch(error => {
                console.log(error.message)
                toast.error("Please Check Your Email or Password is Okay !!")
            })


    }


    const handleGoogleLogin = () => {
        googleSignIn()
            .then(result => {
                console.log(result.user)
                toast.success('You have successfully login !!')
                setTimeout(() => {
                    navigate(`${location.state ? location.state : '/'}`);
                }, 2000);
                
                setUser(result.user)
            })
            .catch(error => {
                console.log(error.message)
                toast.error("Please Check Your Email or Password is Okay !!")
            })
    }


    return (
        <div className='bg-no-repeat bg-cover  bg-center' style={{ backgroundImage: `url(${BackImg})` }}>
            <Helmet>
                <title>Login- Alpha App Store</title>
                <link rel="stylesheet" href={url} />
            </Helmet>
            <div className="flex justify-center items-center p-10">
                <div className="w-[400px]">

                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <h1 className='text-3xl font-bold'>Please Login</h1>
                            <form onSubmit={handleLoginSubmit}>
                                <label className="label">Email</label>
                                <input type="email" name='email' className="input mb-4" placeholder="Email" required />
                                <label className="label">Password</label>
                                <input type="password" name='password' className="input" placeholder="Password" required />
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button type='submit' className="btn btn-neutral my-4 w-full">Login</button>

                                <div><p>Don't Have an Account? Please <span className='text-blue-500'><NavLink to='/register'>Register</NavLink></span></p></div>
                            </form>
                            <button onClick={handleGoogleLogin} className="btn bg-white text-black border-[#e5e5e5] mb-4 mt-3 w-full hover:bg-blue-300">
                                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                Login with Google
                            </button>
                            <ToastContainer></ToastContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;