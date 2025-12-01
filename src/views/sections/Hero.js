import React from 'react';
import { FiCheckCircle, FiAward, FiUsers, FiTarget, FiBook, FiStar, FiClock } from 'react-icons/fi';
import { heroData } from '../../data';
import heroImage from '../../assets/images/hero_img.png';

const Hero = () => {
    return (
        <section id="home" className="hero">
            {/* Background Pattern */}
            <div className="hero-pattern"></div>

            <div className="hero-container">
                <div className="hero-content">
                    {/* Top Badge with Icon */}
                    <div className="hero-badge-wrapper">
                        <div className="hero-badge">
                            <FiAward className="hero-badge-icon" />
                            <span>{heroData.badge.text}</span>
                        </div>   
                    </div>

                    {/* Main Heading with Modern Typography */}
                    <h1 className="hero-title">
                        {heroData.title}
                        <span className="hero-title-gradient ml-2">
                            {heroData.titleHighlight}
                        </span>
                    </h1>

                    {/* Subheading */}
                    <p className="hero-subtitle">
                        At <b>UPSC Mentors</b>, we believe that the right guidance can change a student's journey and
                        their future. The UPSC Civil Services Examination demands far more than hard work; it requires
                        direction, clarity, discipline, and a strategy built on experience. Our mission is simple: <b>to deliver
                        top-level mentorship that helps aspirants reach their highest potential.</b>
                    </p>

                    {/* Key Features List */}
                    <div className="hero-features">
                        <div className="hero-feature">
                            <FiCheckCircle className="hero-feature-icon" />
                            <span>Personalized Study Plans</span>
                        </div>
                        <div className="hero-feature">
                            <FiCheckCircle className="hero-feature-icon" />
                            <span>Live Doubt Clearing Sessions</span>
                        </div>
                        <div className="hero-feature">
                            <FiCheckCircle className="hero-feature-icon" />
                            <span>100+ Mock Tests & Materials</span>
                        </div>
                    </div>

                    {/* Left Side */}
                    <div className="hero-stats">
                        <div className="hero-stat">
                            <div className="hero-stat-icon">
                                <FiUsers />
                            </div>
                            <div className="hero-stat-content">
                                <div className="hero-stat-value">1000+</div>
                                <div className="hero-stat-label">Active Students</div>
                            </div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-icon">
                                <FiTarget />
                            </div>
                            <div className="hero-stat-content">
                                <div className="hero-stat-value">200+</div>
                                <div className="hero-stat-label">Selections</div>
                            </div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-icon">
                                <FiBook />
                            </div>
                            <div className="hero-stat-content">
                                <div className="hero-stat-value">15+</div>
                                <div className="hero-stat-label">Years Experience</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="hero-visual">
                    {/* Main Image */}
                    <div className="hero-image-container">
                        <div className="hero-image-frame">
                            <img 
                                src={heroImage} 
                                alt="UPSC Mentors - Excellence in Civil Services Preparation" 
                                className="hero-image"
                            />
                            
                            {/* Corner Accents */}
                            <div className="hero-corner hero-corner--tl"></div>
                            <div className="hero-corner hero-corner--tr"></div>
                            <div className="hero-corner hero-corner--bl"></div>
                            <div className="hero-corner hero-corner--br"></div>
                        </div>
                    </div>

                    {/* Floating Badges */}
                    <div className="hero-achievement hero-achievement--1">
                        <div className="hero-achievement-icon">
                            <FiStar />
                        </div>
                        <div className="hero-achievement-content">
                            <div className="hero-achievement-value">99%</div>
                            <div className="hero-achievement-label">Success Rate</div>
                        </div>
                    </div>

                    <div className="hero-achievement hero-achievement--2">
                        <div className="hero-achievement-icon">
                            <FiAward />
                        </div>
                        <div className="hero-achievement-content">
                            <div className="hero-achievement-value">#1</div>
                            <div className="hero-achievement-label">Top Ranked</div>
                        </div>
                    </div>

                    <div className="hero-achievement hero-achievement--3">
                        <div className="hero-achievement-icon">
                            <FiClock />
                        </div>
                        <div className="hero-achievement-content">
                            <div className="hero-achievement-value">24/7</div>
                            <div className="hero-achievement-label">Support</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Wave */}
            <div className="hero-wave">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0,60 C240,100 480,100 720,60 C960,20 1200,20 1440,60 L1440,120 L0,120 Z" fill="white" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
