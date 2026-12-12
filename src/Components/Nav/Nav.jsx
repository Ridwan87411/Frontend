import { useEffect, useRef, useState } from 'react';
import './Nav.css';
import landscape from '../../assets/minimal-30-inswall-min-00030.png';
import sunIcon from '../../assets/sun-fill.png';
import lockIcon from '../../assets/lock.png';

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuToggle = useRef(null);
    const firstMenuLink = useRef(null);

    useEffect(() => {
        if (menuOpen) firstMenuLink.current?.focus({ preventScroll: true });
    }, [menuOpen]);

    function handleEscape(event) {
        if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false);
            menuToggle.current?.focus();
        }
    }

    return (
        <header className="site-header">
            <nav className="site-nav" aria-label="Primary navigation" onKeyDown={handleEscape}>
                <a className="site-logo" href="/">
                    <span>Inforisen</span>
                </a>

                <div className="nav-links" id="primary-menu" data-open={menuOpen} onClick={() => setMenuOpen(false)}>
                    <a ref={firstMenuLink} href="#home">Home</a>
                    <a href="#service">Service</a>
                    <a href="#features">API</a>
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
                    <button
                        className="nav-menu-toggle"
                        ref={menuToggle}
                        type="button"
                        aria-expanded={menuOpen}
                        aria-controls="primary-menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Nav;
