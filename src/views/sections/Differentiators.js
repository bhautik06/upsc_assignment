import React, { useMemo } from 'react';
import {
    FiUsers,
    FiCalendar,
    FiTarget,
    FiTrendingUp,
    FiEdit,
    FiFileText,
    FiMessageCircle,
    FiCompass,
    FiDollarSign
} from 'react-icons/fi';
import { differentiatorsData } from '../../data';
import SectionHeader from '../../components/SectionHeader';

const Differentiators = () => {
    const getIcon = (iconName) => {
        const icons = {
            'users': FiUsers,
            'calendar': FiCalendar,
            'target': FiTarget,
            'trending-up': FiTrendingUp,
            'edit': FiEdit,
            'file-text': FiFileText,
            'message-circle': FiMessageCircle,
            'compass': FiCompass,
            'dollar-sign': FiDollarSign,
        };
        const Icon = icons[iconName];
        return Icon ? <Icon /> : null;
    };

    const differentiators = useMemo(() => {
        return differentiatorsData.differentiators;
    }, []);

    return (
        <section id="differentiators" className="differentiators">
            <div className="container">
                <SectionHeader 
                    badge="What Makes Us Different"
                    badgeIcon={true}
                    title={differentiatorsData.title}
                    subtitle={differentiatorsData.subtitle}
                />

                <div className="differentiators-grid">
                    {differentiators.map((item, index) => (
                        <div key={index} className="differentiators-card">
                            <div className="differentiators-icon">
                                {getIcon(item.icon)}
                            </div>
                            <h3 className="differentiators-card-title">{item.title}</h3>
                            <p className="differentiators-card-description">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Differentiators;

