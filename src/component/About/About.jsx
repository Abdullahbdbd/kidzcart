import React from 'react';
import AboutBanner from './AboutBanner';
import AboutCarts from './AboutCarts';
import StatsSection from './StatsSection';
import Teams from './Teams';

const About = () => {
    return (
        <div>
            <title>About</title>
            <AboutBanner></AboutBanner>
            <AboutCarts></AboutCarts>
            <StatsSection></StatsSection>
            <Teams></Teams>
        </div>
    );
};

export default About;