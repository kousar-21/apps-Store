import React from 'react';
import { NavLink } from 'react-router';

const TrendingApps = ({ data }) => {
    const apps = data.filter((item) => item.rating > 4.6);

    // console.log(apps)
    return (
        <div className='grid grid-cols-1 md:grid-cols-4 gap-5 p-10'>
            {
                apps.map((app) => (
                    <div key={app.id} className="card bg-base-100 shadow-sm">
                        <NavLink to={`/app-detail/${app.id}`}>
                        <div>
                            <img className='h-[300px] w-full rounded-lg'
                                src={app.thumbnail}
                                alt="thumbnail" />
                        </div>
                        <div className="card-body">
                            <h2 className='text-blue-900 text-2xl font-bold'>{app.name}</h2>
                            <p className='text-[#10101070] text-lg font-medium'>Ratings: {app.rating}</p>
                            <h2 className='text-sky-700 text-lg font-medium'>Download: {app.downloads}</h2>                          
                        </div>
                        </NavLink>
                    </div>
                ))
            }

        </div>
    );
};

export default TrendingApps;