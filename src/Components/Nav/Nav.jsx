import React from 'react';
import './Nav.css';
import landscape from '../../assets/minimal-30-inswall-min-00030.png';
import sunIcon from '../../assets/sun-fill.png';
import lockIcon from '../../assets/lock.png';

const Nav = () => {
    return (
        <header className="site-header">
            <nav className="site-nav" aria-label="Primary navigation">
                <a className="site-logo" href="/">
                    <span>Inforisen</span>
                </a>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#service">Service</a>
                    <a href="#api">API</a>
                    <a href="#about">About Us</a>
                    <a href="#contact">Contact Us</a>
                    <a href="#blog">Blog</a>
                </div>

                <div className="nav-actions">
                    <a className="sign-up" href="#sign-up">
                        <img className="sign-up-icon" src={lockIcon} alt="" />
                        Sign Up
                    </a>
                    <button
                        className="theme-toggle"
                        type="button"
                        aria-label="Toggle theme"
                        style={{ backgroundImage: `url(${landscape})` }}
                    >
                        <img className="toggle-knob" src={sunIcon} alt="" />
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Nav;
