import React from 'react';
import { NavLink } from 'react-router';

const Productivity = ({ data }) => {
    const apps = data.filter((item) => item.category === 'Productivity');
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-10'>
            {
                apps.map((app) => (
                    <div key={app.id} className="card bg-base-100 shadow-sm">
                       <NavLink to={`/app-detail/${app.id}`}>
                         <div className="px-10 pt-10">
                            <img
                                src={app.thumbnail}
                                alt="Shoes"
                                className="h-[250px] border w-full rounded-xl" />
                        </div>
                        <div className="card-body px-10">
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

export default Productivity;