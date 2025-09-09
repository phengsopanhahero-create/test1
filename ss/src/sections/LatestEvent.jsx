import React from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Cards/Card'
import CardContent from '../components/Cards/CardContent'
import { CalendarDays, UserRound } from 'lucide-react'
import getEvents from '../data/events'

const LatestEvent = () => {
    const navigate = useNavigate();

    const handleSeeMoreEvents = () => {
        navigate('/ceremonies');
    }

    return (
        <div className="pt-4 md:pt-4 lg:pt-4 xl:pt-4 my-8 md:my-4 lg:my-4 xl:my-8 px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-md md:text-2xl lg:text-2xl xl:text-2xl font-normal md:font-bold lg:font-bold xl:font-bold oswald-text">LATEST EVENT OR CEREMONY</h2>

                <button
                    className="inline-flex items-center mt-4 bg-yellow-500 text-white font-bold px-6 py-3 rounded-full hover:bg-yellow-600 transition"
                    onClick={handleSeeMoreEvents}
                >
                    See All Events →
                </button>

            </div>
            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
                {getEvents().map((item, index) => (
                    <Card key={index} className="relative oswald-text md:flex-row items-center justify-between">
                        <img src={item.image} alt={item.name} className="rounded-t-xl w-full h-40 object-cover" />
                        <CardContent>
                            {/* <div>
                                <span className="absolute top-2 left-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded">
                                    ⚡ New Event
                                </span>
                                <span className="absolute top-2 right-2 bg-gray-300 text-black text-xs px-2 py-1 rounded">
                                    Upcoming
                                </span>
                            </div> */}
                            <div className='flex gap-2'>
                                <div className="gap-2 flex items-center">
                                    <UserRound size={16} />
                                    <span>{item.author}</span>
                                </div>
                                <div className="gap-2 flex items-center">
                                    <CalendarDays size={16} />
                                    <span>{item.created_at}</span>
                                </div>
                            </div>
                            <h2 className="text-lg font-semibold mb-1">{item.title}</h2>
                            <a href="#" className="inline-flex items-center mt-4 bg-yellow-500 text-white font-bold px-6 py-3 rounded-full hover:bg-yellow-600 transition">
                                Read more →
                            </a>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default LatestEvent