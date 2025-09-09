import React from 'react'
import { HomeSection } from '../sections/HomeSection'
import { OurMenuSection } from '../sections/OurMenuSection'
import FoodSetSection from '../sections/FoodSetSection'
import OfferSection from '../sections/OfferSection'
import TestimonialSection from '../sections/TestimonialSection'
import MostOrdered from '../sections/MostOrdered'
import LatestCeremonies from '../pages/ceremonies/LatestCeremonies'
import IncomingEvent from '../sections/IncomingEvent'
import FooterLayout from '../layouts/FooterLayout'

export const HomePage = () => {
    return (
        <div>
            <HomeSection />
            <OurMenuSection />
            <IncomingEvent />
            <FoodSetSection />
            <MostOrdered />
            {/* <OfferSection /> */}
            {/* <TestimonialSection /> */}
            <LatestCeremonies />
        </div>
    )
}
