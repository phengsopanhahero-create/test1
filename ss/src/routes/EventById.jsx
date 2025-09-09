import React from 'react'
import { ScrollRestoration } from 'react-router-dom'
import Event1 from '../assets/event/event1.webp'
import Brocolli from '../assets/food/green-broccoli.jpg';
import Onion from '../assets/food/purple-onion.jpg';
import Pepper from '../assets/food/pepper.jpg';
import Cabbage from '../assets/food/cabbage.jpg';
import Card from '../components/Cards/Card'
import CardContent from '../components/Cards/CardContent';
import Header from '../components/Headers/Header';

const items = [
    {
        name: 'Green Broccoli',
        price: 8,
        originalPrice: 9,
        discount: 11,
        image: Brocolli,
    },
    {
        name: 'Purple Onion',
        price: 10,
        originalPrice: 12,
        discount: 17,
        image: Onion,
        countdown: '130d 5h 2m 8s',
    },
    {
        name: 'Chile Bell Pepper',
        price: 18,
        image: Pepper,
    },
    {
        name: 'Green Cabbage',
        price: 15,
        image: Cabbage,
    },
    {
        name: 'Green Broccoli',
        price: 8,
        originalPrice: 9,
        discount: 11,
        image: Brocolli,
    },
    {
        name: 'Chile Bell Pepper',
        price: 18,
        image: Pepper,
    },
    {
        name: 'Green Cabbage',
        price: 15,
        image: Cabbage,
    },
    {
        name: 'Purple Onion',
        price: 10,
        originalPrice: 12,
        discount: 17,
        image: Onion,
        countdown: '130d 5h 2m 8s',
    },
];
const EventById = () => {

    return (
        <div>
            <ScrollRestoration />
            <div>
                <Header>
                    <h2>
                        Sen Kbal Teuk - សែនក្បាលទឹក
                    </h2>
                </Header>

                <div className='px-4 md:px-6 lg:px-12 xl:px-24 2xl:px-48'>
                    <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                        <img
                            src={Event1}
                            alt="Celebrate Health Products"
                            className="rounded-2xl shadow-md h-[360px] object-cover w-full"
                        />
                        <div className="text-center lg:text-left mt-8 lg:mt-0 oswald-text">
                            <div className="text-pink-600 font-bold text-lg">Pre-booking</div>
                            <h2 className="text-green-800 text-4xl font-bold my-2">Available on the upcoming national ceremony</h2>
                            <p className="text-gray-600 max-w-md">
                                Treat yourself to dishes made up of exotic vegetables and cherish the eccentric taste of these veggies
                            </p>
                        </div>
                    </div>
                    <div>
                        <h3 className='text-xl my-12 oswald-text'>មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥ មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥ មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥ មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥ មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥ មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥ មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥ មឺនុយម្ហូបសម្រាប់ក្នុងឪកាសពិធីសែនក្បាលទឹក នាវេលាថ្ងៃទី ៣ សីហា ២០២៥</h3>
                    </div>
                </div>

                <div className='px-4 md:px-12 lg:px-24 xl:px-48 2xl:px-96'>
                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-4">
                        {items.map((item, index) => (
                            <Card key={index} className="relative oswald-text">
                                <img src={item.image} alt={item.name} className="rounded-t-xl w-full h-40 object-cover" />
                                <CardContent>
                                    <p className="text-sm text-gray-600">★★★★★ (0)</p>
                                    <h2 className="text-lg font-semibold mb-1">{item.name}</h2>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default EventById