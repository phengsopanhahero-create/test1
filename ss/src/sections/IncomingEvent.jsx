import React from 'react'
import Event1 from '../assets/event/event1.webp'
import { useNavigate } from 'react-router-dom'
import getFeatureSloganCards from '../data/featureSloganCard'

const IncomingEvent = () => {

    const navigate = useNavigate();

    const handleViewDetail = () => {
        navigate('/events/1');
    };

    return (
        <div
            className="pt-4 md:pt-4 lg:pt-4 xl:pt-4 mt-12 md:mt-8 lg:mt-12 xl:mt-16 px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96"
        >
            <h3 className="text-md md:text-2xl lg:text-2xl xl:text-2xl font-normal md:font-bold lg:font-bold xl:font-bold oswald-text">
                UPCOMING EVENTS
            </h3>
            <div className="p-0 md:p-10 lg:p-10 xl:p-10 flex flex-col lg:flex-row gap-8 items-center justify-between">
                <img
                    src={Event1}
                    alt="Celebrate Health Products"
                    className="rounded-2xl shadow-md h-[280px] object-cover w-full"
                />
                <div className="text-center lg:text-left mt-8 lg:mt-0 oswald-text">
                    <div className="text-pink-600 font-bold text-lg">Pre-booking</div>
                    <h2 className="text-green-800 text-4xl font-bold my-2">Available on the upcoming national ceremony</h2>
                    <p className="text-gray-600 max-w-md">
                        Treat yourself to dishes made up of exotic vegetables and cherish the eccentric taste of these veggies
                    </p>
                    <div className='flex flex-col items-center lg:items-start'>
                        <button
                            onClick={handleViewDetail}
                            className="mt-6 px-6 py-3 bg-yellow-500 text-white rounded-full flex items-center gap-2 hover:bg-yellow-600">
                            View Detail
                            <span className="text-white text-xl">➜</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 md:my-0 lg:pt-y xl:pt-y oswald-text">
                {getFeatureSloganCards().map((card, idx) => (
                    <div
                        key={idx}
                        className="border-dashed border-2 border-gray-300 p-6 rounded-xl flex items-start gap-4"
                    >
                        <div className="text-3xl">{card.icon}</div>
                        <div>
                            <h3 className="font-semibold text-gray-800">{card.title}</h3>
                            <p className="text-gray-600 text-sm">{card.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default IncomingEvent