import React, { useMemo } from 'react';
import { FiUser, FiPackage, FiTrendingUp, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { whyUsData } from '../../data';
import SectionHeader from '../../components/SectionHeader';

const WhyUs = () => {
    const getIcon = (iconName) => {
        const icons = {
            'user': FiUser,
            'package': FiPackage,
            'trending-up': FiTrendingUp,
            'check-circle': FiCheckCircle,
        };
        const Icon = icons[iconName];
        return Icon ? <Icon /> : null;
    };

    const features = useMemo(() => {
        return whyUsData.features;
    }, []);

    return (
        <section id="why-us" className="why-us">
            <div className="container">
                <SectionHeader 
                    badge="Why Choose Us"
                    badgeIcon={true}
                    title={whyUsData.title}
                    subtitle={whyUsData.subtitle}
                    align="center"
                />
            </div>

            {/* Features Grid */}
            <div className="container">
                <div className="why-us-wrapper">
                    {features.map((feature, index) => (
                        <div key={index} className={`why-us-feature why-us-feature--${index + 1}`}>
                            <div className="why-us-feature-icon">
                                {getIcon(feature.icon)}
                            </div>
                            <div className="why-us-feature-content">
                                <h3 className="why-us-feature-title">{feature.title}</h3>
                                <p className="why-us-feature-description">{feature.description}</p>
                                <button className="why-us-feature-link">
                                    <span>Learn More</span>
                                    <FiArrowRight />
                                </button>
                            </div>
                            <div className="why-us-feature-bg"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyUs;