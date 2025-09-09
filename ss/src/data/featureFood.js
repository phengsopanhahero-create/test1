
import chickenImage from '../assets/food/roasted-chicken.png';
import healthy1Image from '../assets/food/healthy1.png';
import healthy2Image from '../assets/food/healthy2.png';

const getFeatureFood = () => {
    return [
        {
            id: 1,
            src: chickenImage,
            alt: 'Roasted Chicken',
            title: 'Roasted Chicken',
            description: 'Enjoy our delicious roasted chicken, a perfect blend of spices and tenderness that melts in your mouth.',
        },
        {
            id: 2,
            src: healthy1Image,
            alt: 'Healthy Meal',
            title: 'Healthy Meal',
            description: 'Savor our healthy meal options, crafted with fresh ingredients to nourish your body and delight your taste buds.',
        },
        {
            id: 3,
            src: healthy2Image,
            alt: 'Roasted Chicken',
            title: 'Roasted Chicken',
            description: 'Indulge in our signature roasted chicken, seasoned to perfection and served with a side of love.',
        },
    ]
}

export default getFeatureFood;