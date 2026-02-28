import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import StatsSection from '../components/StatsSection';
import Testimonials from '../components/Testimonials';

const Home = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Hero />
            <Services />
            <StatsSection />
            <Testimonials />
        </>
    );
};

export default Home;
