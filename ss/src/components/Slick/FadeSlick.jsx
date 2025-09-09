import React from "react";
import Slider from "react-slick";

function FadeSlick({ children, sliderSettings }) {
    
    const settings = {
        dots: false,
        fade: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        waitForAnimate: false
    };

    return (
        <Slider {...sliderSettings}>
            {children}
        </Slider>
    );
}

export default FadeSlick;
