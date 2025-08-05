import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import Error from "../Pages/Error/Error";
import App from "../App";
import Home from "../Components/Home/Home";
import Apps from "../Components/Apps/Apps";
import Spinner from "../Pages/Spinner/Spinner";
import Profile from "../Pages/Profile/Profile";
import About from "../Pages/About/About";
import AppDetails from "../Components/AppDetails/AppDetails";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import PrivateRoute from "../Components/Context/PrivateRoute";



export const router = createBrowserRouter([
    {
        path: '/',
        element: <Root></Root>,
        hydrateFallbackElement: <Spinner></Spinner>,
        children: [
            // {
            //     path: '/',
            //     element: <Home></Home>
            // },
            {
                path: '/',
                element: <Apps></Apps>,
                
                loader: () => fetch('../appsStore.json')
            },
            {
                path: '/app-detail/:id',
                element: <PrivateRoute><AppDetails></AppDetails></PrivateRoute>,
                
                loader: () => fetch('../appsStore.json')
            },
            {
                path: '/profile',
                
                element: <Profile></Profile>
            },
            {
                path: '/about',
                
                element: <About></About>
            },
            {
                path: '/login',
                
                element: <Login></Login>
            },
            {
                path: '/register',
                
                element: <Register></Register>
            },
        ]
    },
    // {
    //     path: '/app',
    //     element: <App></App>
    // },
    {
        path: '/*',
        element: <Error></Error>
    }
])


