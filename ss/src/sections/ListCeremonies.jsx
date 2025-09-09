
import React from 'react'
import Header from '../components/Headers/Header';
import { ScrollRestoration, useNavigate } from 'react-router';
import getEventData from '../data/events';
import { ArrowRight } from 'lucide-react';

const ListCeremonies = () => {
    
    const eventData = getEventData()
    const navigate = useNavigate();
    const handleSeeEventDetails = ({eventId}) => {
        navigate(`/ceremonies/${eventId}`);
    }

    return (
        <div>
            <ScrollRestoration />
            <Header
                appendTitle="Home"
            />
            <div className='mt-0 md:mt-4 lg:mt-0 xl:mt-0 px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96'>
                <div className="event-slider">
                    {eventData.map((event) => (

                        <div key={event.id} className="event-card flex flex-col-reverse md:flex-row items-center justify-between p-4 min-h-[30vh] md:min-h-[50vh] pt-4 md:pt-0">
                            <div className="text-left space-y-4 mt-6 md:mt-0 lg:mt-0 xl:mt-0 oswald-text">
                                <h3 className="text-2xl md:text-3xl font-bold text-gray-800">{event.title}</h3>
                                <p className="text-md font-bold text-gray-700">{event.description }</p>
                                <p className="text-sm text-gray-500">{event.author} • {event.date}</p>
                                <button href="#" 
                                    className="inline-flex items-center mt-4 bg-yellow-500 text-white font-bold px-6 py-3 rounded-full hover:bg-yellow-600 transition"
                                    onClick={() => handleSeeEventDetails(event.id)}
                                >
                                    Read more <ArrowRight/>
                                </button>
                            </div>
                            <div className="flex-shrink-0">
                                <img
                                    src={event.image}
                                    alt={event.alt}
                                    className="rounded-lg shadow-lg object-cover h-96 w-96 max-w-full"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ListCeremonies