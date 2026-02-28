import React from 'react';

const CTASection = () => {
    return (
        <section id="contatti" className="section" style={{
            background: 'linear-gradient(rgba(0, 82, 204, 0.9), rgba(0, 82, 204, 0.9)), url("https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1080")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white',
            textAlign: 'center'
        }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Pronto a semplificare il tuo business?</h2>
                <p style={{ fontSize: '1.2rem', marginBottom: '40px', opacity: 0.9 }}>
                    Unisciti alle decine di imprese che hanno già scelto l'automazione intelligente.
                </p>
                <a href="https://wa.me/393508555654" target="_blank" rel="noopener noreferrer" className="btn" style={{
                    backgroundColor: 'white',
                    color: 'var(--primary)',
                    fontSize: '1.1rem',
                    padding: '15px 40px'
                }}>
                    Richiedi una consulenza gratuita
                </a>
            </div>
        </section>
    );
};

export default CTASection;
