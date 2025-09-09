import Brocolli from '../assets/food/green-broccoli.jpg';
import Onion from '../assets/food/purple-onion.jpg';
import Pepper from '../assets/food/pepper.jpg';
import Cabbage from '../assets/food/cabbage.jpg';

const getMostOrders = () => {
  return [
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
  ]
}

export default getMostOrders