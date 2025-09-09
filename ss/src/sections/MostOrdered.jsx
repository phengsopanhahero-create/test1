import React from 'react';
import Card from '../components/Cards/Card';
import CardContent from '../components/Cards/CardContent';
import Select2 from '../components/Dropdowns/Select2.jsx';
import getMostOrders from '../data/mostOrders.js';
import getEventMenuTypes from "../data/eventMenuType.js";

const MostOrdered = () => {
    const eventOptions = getEventMenuTypes();
    return (
        <div
            id="food-set"
            className="pt-4 md:pt-4 lg:pt-4 xl:pt-4 mt-12 md:mt-8 lg:mt-12 xl:mt-16 px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96"
        >
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <h3 className="text-md md:text-2xl lg:text-2xl xl:text-2xl font-normal md:font-bold lg:font-bold xl:font-bold oswald-text">
                    MOST SELECTION <span className="font-medium">BY CUSTOMER</span>
                </h3>
                <Select2 className="w-64 flex items-center rounded-xl shadow-sm" options={eventOptions} />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {getMostOrders().map((item, index) => (
                    <Card key={index} className="relative oswald-text">
                        <img src={item.image} alt={item.name} className="rounded-t-xl w-full h-40 object-cover" />

                        {/* {item.discount && (
                            <span className="absolute top-2 left-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                                ⚡ -{item.discount}%
                            </span>
                        )} */}

                        {/* {item.soldOut && (
                            <span className="absolute top-2 right-2 bg-gray-300 text-black text-xs px-2 py-1 rounded">
                                SOLD OUT
                            </span>
                        )} */}

                        {/* {item.countdown && (
                            <div className="absolute top-14 left-2 text-white text-xs bg-black/70 px-2 py-1 rounded">
                                {item.countdown}
                            </div>
                        )} */}

                        <CardContent>
                            <p className="text-sm text-gray-600">★★★★★ (0)</p>
                            <h2 className="text-lg font-semibold mb-1">{item.name}</h2>
                            {/* <div className="flex items-center gap-2">
                                <p className="text-green-600 font-bold">${item.price.toFixed(2)}</p>
                                {item.originalPrice && (
                                    <p className="text-gray-400 line-through">${item.originalPrice.toFixed(2)}</p>
                                )}
                            </div> */}
                            {/* <div className="flex justify-end mt-2">
                                <Button size="icon" variant="outline">
                                    <ShoppingCart className="h-4 w-4" />
                                </Button>
                            </div> */}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default MostOrdered