import { Sparkles, MessageCircle, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
    const location = useLocation();

    const handleLinkClick = (path) => (e) => {
        if (location.pathname === path) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };

    return (
        <footer style={{ backgroundColor: 'var(--dark)', color: 'white', padding: '80px 0 30px' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: '40px',
                    marginBottom: '60px'
                }}>
                    <div style={{ maxWidth: '300px' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: 'white',
                            marginBottom: '20px'
                        }}>
                            <Sparkles size={24} />
                            <span>Autobiz</span>
                        </div>
                        <p style={{ opacity: 0.7, fontSize: '0.9rem', lineHeight: '1.4' }}>
                            Semplifichiamo il tuo business con soluzioni AI su misura.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Link Rapidi</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', opacity: 0.7, fontSize: '0.9rem' }}>
                            <li><Link to="/" onClick={handleLinkClick('/')} style={{ color: 'white', textDecoration: 'none' }}>Home</Link></li>
                            <li><Link to="/abbonamenti" onClick={handleLinkClick('/abbonamenti')} style={{ color: 'white', textDecoration: 'none' }}>Abbonamenti</Link></li>
                            <li><a href="https://wa.me/393508555654" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none' }}>Contattaci</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Contatti</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', opacity: 0.7, fontSize: '0.9rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Phone size={16} /> +39 3508555654
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <MessageCircle size={16} /> <a href="https://wa.me/393508555654" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none' }}>WhatsApp</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    paddingTop: '30px',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    textAlign: 'center',
                    fontSize: '0.8rem',
                    opacity: 0.5
                }}>
                    © 2026 Autobiz. Tutti i diritti riservati.
                </div>
            </div>

            <style>{`
        .social-link:hover {
          opacity: 1 !important;
          color: var(--primary-light);
        }
      `}</style>
        </footer>
    );
};

export default Footer;
