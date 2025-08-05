import React, { use } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Spinner from '../../Pages/Spinner/Spinner';

const PrivateRoute = ({children}) => {

    const {user, loading} = use(AuthContext);
    const location = useLocation();
    // console.log(location)

    if(loading){
        return <Spinner></Spinner>
    }
    if(user){
        return children
    }
    else{
        return <Navigate state={location.pathname} to='/login'></Navigate>
    }

};

export default PrivateRoute;