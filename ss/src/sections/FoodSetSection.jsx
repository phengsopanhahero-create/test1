import React from "react";
import image1 from '../assets/food/pexels-cristian-rojas-8478182.jpg';
import image2 from '../assets/food/pexels-cup-of-couple-8471703.jpg';
import image3 from '../assets/food/pexels-juliomelanda-1448721.jpg';
import image4 from '../assets/food/pexels-myfoodie-11532336.jpg';
import Select2 from '../components/Dropdowns/Select2.jsx';
import getEventMenuTypes from "../data/eventMenuType.js";

const FoodSetSection = () => {
    const eventOptions = getEventMenuTypes();
    return (
        <div
            id="food-set"
            className="pt-4 md:pt-4 lg:pt-4 xl:pt-4 mt-12 md:mt-8 lg:mt-12 xl:mt-16 px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96"
        >
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <h3 className="text-md md:text-2xl lg:text-2xl xl:text-2xl font-normal md:font-bold lg:font-bold xl:font-bold oswald-text">
                    POPULAR SET <span className="font-medium">OF</span>
                </h3>
                <Select2 className="w-64 flex items-center rounded-xl shadow-sm" options={eventOptions}/>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {/* Left Column */}
                <div className="flex flex-col gap-4">
                    <img
                        src={image1}
                        alt="Burger Offer"
                        className="rounded-2xl shadow-md h-[280px] object-cover w-full"

                    />
                    <img
                        src={image2}
                        alt="Fried Chicken"
                        className="rounded-2xl shadow-md h-[280px] object-cover"
                    />
                </div>

                {/* Center (2 cols for emphasis) */}
                <div className="col-span-1 sm:col-span-2 md:col-span-2">
                    <div className="relative text-white rounded-2xl p-6 h-full overflow-hidden">

                        {/* Image in the background */}
                        <img
                            src={image4}
                            alt="Filet Mignon"
                            className="absolute bottom-0 right-0 w-full object-cover z-0"
                        />

                        {/* Text content on top of image */}
                        <div className="relative z-10">
                            <h3 className="text-xl italic mb-2">Premium Quality</h3>
                            <h2 className="text-3xl font-bold mb-4">Filet mignon</h2>
                        </div>

                    </div>
                </div>


                {/* Right Column */}
                <div>
                    <img
                        src={image3}
                        alt="Burger Deal"
                        className="rounded-2xl shadow-md h-[560px] object-cover"
                    />
                </div>
            </div>
        </div>
    );
};

export default FoodSetSection;
