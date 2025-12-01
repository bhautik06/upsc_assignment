import React from 'react';
import Header from './layout/Header';
import Footer from './layout/Footer';
import Hero from './sections/Hero';
import WhyUs from './sections/WhyUs';
import Courses from './sections/Courses';
import Differentiators from './sections/Differentiators';

const Home = () => {
    return (
        <div className="home-page">
            <Header />
            <main className="main-content">
                <Hero />
                <WhyUs />
                <Courses />
                <Differentiators />
            </main>
            <Footer />
        </div>
    );
};

export default Home;

