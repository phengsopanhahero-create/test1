import React from 'react'
import pizzaIcon from '../assets/food/pizza_vector6.png';
import getOurMenu from '../data/ourMenu';

export const OurMenuSection = () => {
    return (
        <div
            id="our-menu"
            style={{ backgroundColor: '#F9B233' }}
            className="relative px-4 py-2 min-h-max overflow-hidden mt-10 md:mt-0 lg:mt-0 xl:mt-0 2xl:mt-0"
        >
            <img
                src={pizzaIcon}
                alt="Pizza"
                className="absolute top-4 left-4 w-32 z-0"
            />
            <img
                src={pizzaIcon}
                alt="Pizza"
                className="absolute bottom-0 right-10 w-32 z-0"
            />

            <div className='flex flex-col md:flex-row items-center justify-center px-0 md:px-8'>
            <div className="text-white my-10 mx-4 relative z-10">
                <h3 className="text-2xl underline oswald-text">Top Ordered</h3>
                <h1 className="text-4xl font-bold oswald-text">Our Menu</h1>
            </div>

            <div className="flex space-x-6 overflow-x-auto py-4 relative z-10 scrollbar-hide">
                {getOurMenu().map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-3xl p-4 min-w-[180px] shadow-lg flex-shrink-0"
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="rounded-full w-24 h-24 mx-auto object-cover mb-4"
                        />
                        <h2 className="text-center font-semibold text-lg mb-2">
                            {item.title}
                        </h2>
                        <p className="text-center text-gray-600 text-sm">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
            </div>
        </div>
    );
};
