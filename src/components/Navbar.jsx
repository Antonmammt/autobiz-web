import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location]);

    const handleLinkClick = (path) => (e) => {
        if (location.pathname === path) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            setMobileMenuOpen(false);
        }
    };

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            padding: scrolled ? '15px 0' : '25px 0',
            backgroundColor: (scrolled || mobileMenuOpen) ? '#ffffff' : 'transparent',
            backdropFilter: (scrolled && !mobileMenuOpen) ? 'blur(10px)' : 'none',
            boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
            transition: 'all 0.4s ease',
            zIndex: 1000
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" onClick={handleLinkClick('/')} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    fontFamily: 'var(--font-heading)',
                    textDecoration: 'none',
                    position: 'relative',
                    zIndex: 1100
                }}>
                    <Sparkles size={32} />
                    <span>Autobiz</span>
                </Link>

                {/* Desktop menu */}
                <div className="desktop-only" style={{
                    display: 'flex',
                    gap: '30px',
                    alignItems: 'center',
                    fontWeight: 500
                }}>
                    <Link to="/" onClick={handleLinkClick('/')} style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Home</Link>
                    <Link to="/abbonamenti" onClick={handleLinkClick('/abbonamenti')} style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Abbonamenti</Link>
                    <a href="https://wa.me/393508555654" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '10px 20px' }}>Contattaci</a>
                </div>

                {/* Mobile menu toggle */}
                <button
                    className="mobile-only"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary)',
                        cursor: 'pointer',
                        zIndex: 1100,
                        padding: '5px'
                    }}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Navigation - Solid & Premium */}
            {/* Backdrop */}
            {mobileMenuOpen && (
                <div
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'transparent', // No darkening
                        backdropFilter: 'none', // No blur
                        zIndex: 9998,
                    }}
                />
            )}

            {/* Side Drawer - Stabilized & Pre-rendered */}
            <div style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: '300px',
                height: '100dvh', // Use dynamic viewport height
                backgroundColor: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(101%)', // Slightly more than 100% to hide shadow
                transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                zIndex: 9999,
                boxShadow: mobileMenuOpen ? '-10px 0 30px rgba(0, 0, 0, 0.1)' : 'none',
                color: 'var(--dark)',
                willChange: 'transform',
                visibility: 'visible', // Always visible in DOM to prevent layout snap
                overflow: 'hidden'
            }}>
                {/* Header inside drawer */}
                <div style={{
                    padding: '20px 30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    flexShrink: 0,
                    height: '80px' // Fixed header height
                }}>
                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '5px' }}
                    >
                        <X size={28} />
                    </button>
                </div>

                {/* Navigation Links - All together at the top */}
                <div style={{ padding: '0 30px 40px', display: 'flex', flexDirection: 'column', gap: '25px', flex: 1, backgroundColor: 'white' }}>
                    <Link to="/" onClick={handleLinkClick('/')} style={{
                        fontSize: '1.3rem',
                        fontWeight: 700,
                        color: 'var(--dark)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        Home
                    </Link>
                    <Link to="/abbonamenti" onClick={handleLinkClick('/abbonamenti')} style={{
                        fontSize: '1.3rem',
                        fontWeight: 700,
                        color: 'var(--dark)',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        Abbonamenti
                    </Link>

                    <div style={{ paddingTop: '10px' }}>
                        <a href="https://wa.me/393508555654" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{
                            padding: '18px 25px',
                            fontSize: '1.1rem',
                            width: '100%',
                            textAlign: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: '16px',
                            boxShadow: '0 10px 20px rgba(0, 82, 204, 0.15)'
                        }}>
                            Contattaci ora
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
