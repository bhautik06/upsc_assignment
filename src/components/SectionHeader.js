import React from 'react';

const SectionHeader = ({ 
    badge, 
    badgeIcon, 
    title, 
    subtitle, 
    align = 'center',
    className = ''
}) => {
    return (
        <div 
            className={`section-header ${className}`}
            style={{ 
                textAlign: align
            }}
        >
            {badge && (
                <div className="section-header-badge">
                    {badgeIcon && <span className="section-header-badge-dot"></span>}
                    <span>{badge}</span>
                </div>
            )}
            
            {title && (
                <h2 className="section-header-title">{title}</h2>
            )}
            
            {subtitle && (
                <p className="section-header-subtitle">{subtitle}</p>
            )}
        </div>
    );
};

export default SectionHeader;

