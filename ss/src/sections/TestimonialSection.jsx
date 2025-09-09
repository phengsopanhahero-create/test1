import React from 'react'
import HappyFam from '../assets/food/happyfam.jpg'

const TestimonialSection = () => {
    return (
        <div
            className="relative pt-4 md:pt-4 lg:pt-4 xl:pt-4 mt-12 md:mt-8 lg:mt-12 xl:mt-16 px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96"
        >
            <div className="absolute left-0 top-0 h-full w-2/3 bg-gray-100 rounded-r-[120px] -z-10"></div>

            {/* Content */}
            <div className="flex flex-col md:flex-row items-center justify-center relative z-10">
                {/* Left Image */}
                <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
                    <img
                        src={HappyFam}
                        alt="Happy Family"
                        className="max-w-sm rounded-xl shadow-md"
                    />
                </div>

                {/* Right Text */}
                <div className="md:w-1/2 text-center md:text-left px-6">
                    <h3 className="text-green-700 text-2xl italic mb-2">Testimonial</h3>
                    <h2 className="text-2xl font-semibold mb-4">Customer Say About Us</h2>
                    <p className="text-gray-600 text-lg mb-4">
                        <span className="text-3xl leading-none text-gray-400">“</span>
                        Customer service is really fast, and this developer makes great quality themes! I would recommend this theme for all Shopify platforms.
                        <span className="text-3xl leading-none text-gray-400">”</span>
                    </p>
                    <div className="flex items-center justify-center md:justify-start mb-2">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-green-500 text-xl">★</span>
                        ))}
                    </div>
                    <p className="text-sm text-gray-800">
                        <strong>Customer</strong> - From Envato
                    </p>

                    {/* Pagination Dots */}
                    <div className="flex justify-center md:justify-start mt-4 space-x-2">
                        <span className="w-3 h-3 border-2 border-green-600 rounded-full inline-block"></span>
                        <span className="w-3 h-3 bg-black rounded-full inline-block"></span>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default TestimonialSection