import React, { useMemo } from 'react';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { MdSchool } from 'react-icons/md';
import { siteConfig } from '../../data';

const Footer = () => {

    const quickLinks = useMemo(() => {
        return siteConfig.quickLinks;
    }, []);

    const courseLinks = useMemo(() => {
        return siteConfig.courseLinks;
    }, []);

    const legalLinks = useMemo(() => {
        return siteConfig.legalLinks;
    }, []);

    return (
        <footer className="footer">
            <div className="footer-wrapper">
                <div className="footer-top">
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            <div className="footer-logo-bg">
                                <div className="footer-logo-circle footer-logo-circle--1"></div>
                                <div className="footer-logo-circle footer-logo-circle--2"></div>
                                <div className="footer-logo-icon">
                                    <MdSchool />
                                </div>
                            </div>
                            <div className="footer-logo-text">
                                <span className="footer-logo-title">UPSC</span>
                                <span className="footer-logo-subtitle">Future Civil Servants</span>
                            </div>
                        </a>
                        <p className="footer-brand-tagline">{siteConfig.tagline}</p>
                    </div>

                    <div className="footer-links-grid">
                        <div className="footer-column">
                            <h4 className="footer-column-title">Quick Links</h4>
                            <ul className="footer-column-links">
                                {quickLinks.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.link} className="footer-column-link">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-column-title">Our Courses</h4>
                            <ul className="footer-column-links">
                                {courseLinks.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.link} className="footer-column-link">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4 className="footer-column-title">Contact Us</h4>
                            <div className="footer-contact">
                                <div className="footer-contact-item">
                                    <span className="footer-contact-icon">
                                        <FiMail />
                                    </span>
                                    <a href={`mailto:${siteConfig.contact.email}`} className="footer-contact-text">
                                        {siteConfig.contact.email}
                                    </a>
                                </div>
                                <div className="footer-contact-item">
                                    <span className="footer-contact-icon">
                                        <FiPhone />
                                    </span>
                                    <a href={`tel:${siteConfig.contact.phone}`} className="footer-contact-text">
                                        {siteConfig.contact.phone}
                                    </a>
                                </div>
                                <div className="footer-contact-item">
                                    <span className="footer-contact-icon">
                                        <FiMapPin />
                                    </span>
                                    <span className="footer-contact-text">
                                        {siteConfig.contact.address}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
                    </p>
                    <div className="footer-legal">
                        {legalLinks.map((link, index) => (
                            <a key={index} href={link.link} className="footer-legal-link">
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

