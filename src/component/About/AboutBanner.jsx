import React from 'react';
import bannerImg from '../../assets/Boy and doll.jpg'

const AboutBanner = () => {
    return (
        <div>
            <img src={bannerImg} alt="" />

            <div className='text-center mt-14 w-[90%] md:w-[70%] mx-auto'>
                <h2 className='text-2xl md:text-4xl'>About us</h2>
                <p className='text-gray-500 text-xs md:text-sm mt-4'>Entering our toy store is like entering a beautiful realm where creativity and nostalgia coexist. Elaborate hues shimmer in every direction, while shelves brim with an infinite variety of toys, ranging from traditional wooden blocks to the newest cutting-edge electronic devices. Children are running down the aisles with excitement, their eyes wide with awe at all the possibilities in front of them, and laughter fills the air. Every toy has a tale waiting to be told, dreams come true, and imaginations fly.</p>
            </div>
        </div>
    );
};

export default AboutBanner;