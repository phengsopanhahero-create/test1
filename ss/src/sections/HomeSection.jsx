
import React from 'react'
import { ArrowRight } from 'lucide-react';
import FadeSlick from '../components/Slick/FadeSlick';
import getFeatureFood from '../data/featureFood';

export const HomeSection = () => {
    const sliderSettings = {
        dots: false,
        fade: true,
        infinite: true,
        autoplay: true,
        speed: 2000,
        slidesToScroll: 1,
        waitForAnimate: false,
    };

    return (
        <div
            id="home"
            className="px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96"
        >
            <FadeSlick sliderSettings={sliderSettings}>
                {getFeatureFood().map((image) => (
                    <div
                        key={image.id}
                    >
                        <div
                            className="flex flex-col-reverse md:flex-row items-center justify-between p-4 min-h-[80vh] pt-28 md:pt-0 lg:pt-0 xl:pt-0"
                        >
                            {/* Left Section */}
                            <div className="text-center md:text-left space-y-4 inter-text">
                                <div className="hidden text-2xl md:block lg:text-5xl font-bold text-yellow-500 oswald-text">
                                    {/* <span>Book Our</span> */}
                                    {image.title}
                                    <br />
                                    {image.description}
                                    {/* <span className="text-yellow-500">Delicious Meal</span> */}
                                </div>
                                <p className="font-bold text-gray-800 oswald-text">SIEM PHENG Poipet Chef</p>
                                <p className="text-md font-bold text-gray-700 oswald-text">
                                    We are ready to serve you delicious food with the best service!
                                </p>
                                <div className="flex justify-center md:justify-start">
                                    <a href='#our-menu'>
                                    <button className="mt-4 bg-yellow-500 text-white font-bold px-6 py-3 rounded-full flex items-center gap-2 hover:bg-yellow-600 transition oswald-text">
                                        EXPLORE MORE
                                        <div className="bg-white text-yellow-600 p-1 rounded-full">
                                            <ArrowRight size={20} />
                                        </div>
                                    </button>
                                    </a>
                                </div>
                            </div>
                            {/* Right Section */}
                            <img
                                src={image.src}
                                alt={image.alt}
                                className="w-[250px] md:w-[400px] lg:w-[400px] xl:w-[400px] 2xl:w-[400px] h-auto rounded-full shadow-xl"
                            />

                        </div>

                    </div>
                ))}
            </FadeSlick>
        </div>
    );
}
