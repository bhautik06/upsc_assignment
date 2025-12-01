import React, { useMemo, useState } from 'react';
import { FiUsers, FiRepeat, FiFileText, FiEdit3, FiBook, FiMapPin, FiEdit, FiChevronLeft, FiChevronRight, FiCheck, FiArrowRight } from 'react-icons/fi';
import { coursesData } from '../../data';
import SectionHeader from '../../components/SectionHeader';

const Courses = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const getIcon = (iconName) => {
        const icons = {
            'book': FiBook,
            'repeat': FiRepeat,
            'file-text': FiFileText,
            'edit-3': FiEdit3,
            'edit': FiEdit,
            'map-pin': FiMapPin,
            'users': FiUsers,
        };
        const Icon = icons[iconName];
        return Icon ? <Icon /> : null;
    };

    const formatPrice = (course) => {
        if (course.period) {
            return `${course.currency}${course.price.toLocaleString()}/${course.period}`;
        }
        return `${course.currency}${course.price.toLocaleString()}/-`;
    };

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % coursesData.courses.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + coursesData.courses.length) % coursesData.courses.length);
    };

    const courses = useMemo(() => {
        return coursesData.courses;
    }, []);
    
    return (
        <section id="courses" className="courses">
            <div className="container">
                <SectionHeader
                    badge="Popular Programs"
                    badgeIcon={true}
                    title={coursesData.title}
                    subtitle={coursesData.subtitle}
                    align="center"
                />

                <div className="courses-slider">
                    <div className="courses-stack">
                        {courses.map((course, index) => {
                            let position = index - activeIndex;

                            // Handle wrap-around
                            if (position < -2) position += coursesData.courses.length;
                            if (position > 2) position -= coursesData.courses.length;

                            const isActive = position === 0;
                            const isVisible = Math.abs(position) <= 2;

                            return (
                                <div
                                    key={index}
                                    className={`courses-stack-card ${isActive ? 'courses-stack-card--active' : ''} ${!isVisible ? 'courses-stack-card--hidden' : ''}`}
                                    style={{
                                        '--position': position,
                                        zIndex: 10 - Math.abs(position),
                                        transform: `
                                            translateX(${position * 35}%) 
                                            translateY(${Math.abs(position) * 20}px) 
                                            scale(${1 - Math.abs(position) * 0.1})
                                        `,
                                        opacity: isVisible ? (1 - Math.abs(position) * 0.3) : 0,
                                    }}
                                    onClick={() => {
                                        if (position === 1) nextSlide();
                                        if (position === -1) prevSlide();
                                    }}
                                >
                                    {course.popular && (
                                        <div className="courses-stack-popular">
                                            <span>⭐ Most Popular</span>
                                        </div>
                                    )}

                                    <div className="courses-stack-icon">
                                        {getIcon(course.icon)}
                                    </div>

                                    <h3 className="courses-stack-title">{course.title}</h3>
                                    <p className="courses-stack-subtitle">{course.subtitle}</p>

                                    <div className="courses-stack-price">
                                        <span>{formatPrice(course)}</span>
                                    </div>

                                    <ul className="courses-stack-features">
                                        {course.features.map((feature, fidx) => (
                                            <li key={fidx}>
                                                <FiCheck />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button className="courses-stack-cta">
                                        <span>Enroll Now</span>
                                        <FiArrowRight />
                                    </button>
                                </div>
                            );
                        })}
                    </div>

                    {/* Bottom Indicators */}
                    <div className="courses-indicators">
                        {/* Left Navigation Button */}
                        <button
                            onClick={prevSlide}
                            className="courses-nav-indicator"
                            aria-label="Previous course"
                        >
                            <FiChevronLeft />
                        </button>

                        {/* Card Counter */}
                        <div className="courses-card-counter">
                            <span className="courses-card-number">{String(activeIndex + 1).padStart(2, '0')}</span>
                            <span className="courses-card-separator">—</span>
                            <span className="courses-card-total">{String(coursesData.courses.length).padStart(2, '0')}</span>
                        </div>

                        {/* Right Navigation Button */}
                        <button
                            onClick={nextSlide}
                            className="courses-nav-indicator"
                            aria-label="Next course"
                        >
                            <FiChevronRight />
                        </button>
                    </div>


                </div>
            </div>
        </section>
    );
};

export default Courses;
