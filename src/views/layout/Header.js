import React, { useState, useEffect } from 'react';
import { FiX, FiArrowUpRight, FiMail } from 'react-icons/fi';
import { MdSchool } from 'react-icons/md';
import { siteConfig } from '../../data';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#why-us' },
        { label: 'Courses', href: '#courses' },
        { label: 'Programs', href: '#differentiators' },
        { label: 'Contact', href: '#contact' },
    ];

    return (
        <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
            {/* Top Bar */}
            <div className="header-topbar">
                <div className="header-topbar-inner">
                    <div className="header-topbar-item">
                        <FiMail size={14} />
                        <span>{siteConfig.contact.email}</span>
                    </div>
                    <div className="header-topbar-divider"></div>
                    <div className="header-topbar-item">
                        <span>📞 {siteConfig.contact.phone}</span>
                    </div>
                    <div className="header-topbar-cta">
                        Limited Seats Available - Enroll Today! 🎓
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="header-main">
                <div className="header-container">
                    {/* Logo */}
                    <a href="#home" className="header-logo">
                        <div className="header-logo-bg">
                            <div className="header-logo-circle header-logo-circle--1"></div>
                            <div className="header-logo-circle header-logo-circle--2"></div>
                            <div className="header-logo-icon">
                                <MdSchool />
                            </div>
                        </div>
                        <div className="header-logo-text">
                            <span className="header-logo-title">UPSC</span>
                            <span className="header-logo-subtitle">Future Civil Servants</span>
                        </div>
                    </a>

                    {/* Navigation */}
                    <nav className="header-nav">
                        {navItems.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                className="header-nav-item"
                                style={{ '--index': index }}
                            >
                                <span className="header-nav-label">{item.label}</span>
                            </a>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="header-actions">
                        <a href="#enroll" className="header-cta">
                            <span>Start Learning</span>
                            <FiArrowUpRight className="header-cta-icon" />
                        </a>
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="header-hamburger"
                            aria-label="Toggle menu"
                        >
                            <span className={`header-hamburger-box ${isMobileMenuOpen ? 'active' : ''}`}>
                                <span className="header-hamburger-inner"></span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`header-mobile ${isMobileMenuOpen ? 'header-mobile--open' : ''}`}>
                <div className="header-mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
                <div className="header-mobile-content">
                    <div className="header-mobile-header">
                        <a href="#home" className="header-logo">
                            <div className="header-logo-bg">
                                <div className="header-logo-circle header-logo-circle--1"></div>
                                <div className="header-logo-circle header-logo-circle--2"></div>
                                <div className="header-logo-icon">
                                    <MdSchool />
                                </div>
                            </div>
                            <div className="header-logo-text">
                                <span className="header-logo-title">UPSC</span>
                                <span className="header-logo-subtitle">Future Civil Servants</span>
                            </div>
                        </a>
                        <button onClick={() => setIsMobileMenuOpen(false)} className="header-mobile-close">
                            <FiX size={24} />
                        </button>
                    </div>

                    <nav className="header-mobile-nav">
                        {navItems.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="header-mobile-link"
                                style={{ '--index': index }}
                            >
                                <span className="header-mobile-link-text">{item.label}</span>
                                <FiArrowUpRight className="header-mobile-link-icon" />
                            </a>
                        ))}
                    </nav>

                    <div className="header-mobile-actions">
                        <a href="#enroll" className="header-mobile-cta" onClick={() => setIsMobileMenuOpen(false)}>
                            <span>Start Learning</span>
                            <FiArrowUpRight />
                        </a>
                    </div>

                    <div className="header-mobile-footer">
                        <p>Need assistance? Contact us</p>
                        <a href={`tel:${siteConfig.contact.phone}`}>📞 {siteConfig.contact.phone}</a>
                        <a href={`mailto:${siteConfig.contact.email}`}>✉️ {siteConfig.contact.email}</a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
