import HouseWarming from '../assets/event/housewarming.jpg'
import Engage from '../assets/event/engage.jpg'

const getEvents = () => {
    return [
        {
            id: 1,
            image: HouseWarming,
            title: 'សិរីសួស្តីពិធីឡើងគេហដ្ឋានថ្មី ',
            date: '18th Nov 2024',
            author: 'By Lim Socheata',
            description: 'Some description in Khmer language here',
        },
        {
            id: 2,
            image: Engage,
            title: '🎗️សិរីសួស្តីពិធីភ្ជាប់ពាក្យ ហាក់ 💞 ហ្វុង ⏱️ ០៩ មិថុនា ២០២៥ 📍ភូមិបាលិលេយ្យ ២ ក្រុងប៉ោយប៉ែត',
            date: '18th Nov 2024',
            author: 'By Admin',
            description: '',
        },
        {
            id: 3,
            image: HouseWarming,
            title: 'សិរីសួស្តីពិធីឡើងគេហដ្ឋានថ្មី ',
            date: '18th Nov 2024',
            author: 'By Lim Socheata',
            description: 'Some description in Khmer language here',
        },
    ];
};

export default getEvents; // ✅ Export the function.