import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="section" style={{
            minHeight: '70vh',
            paddingTop: '160px',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, #ffffff 0%, #f0f7ff 100%)',
            overflow: 'hidden',
            position: 'relative'
        }}>
            {/* Decorative dots/circles background */}
            <div style={{
                position: 'absolute',
                top: '10%',
                right: '-5%',
                width: '400px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(0, 82, 204, 0.05) 0%, transparent 70%)',
                borderRadius: '50%',
                zIndex: 0
            }}></div>

            <div className="container" style={{
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 1
            }}>
                <div className="animate-fade-up" style={{ maxWidth: '800px' }}>
                    <h1 style={{
                        fontSize: 'clamp(3rem, 7vw, 4.5rem)',
                        color: 'var(--primary)',
                        marginBottom: '20px'
                    }}>
                        Semplifichiamo il tuo business con l’AI
                    </h1>
                    <p style={{
                        fontSize: '1.5rem',
                        color: 'var(--text-muted)',
                        marginBottom: '40px',
                    }}>
                        Inizia a risparmiare tempo e massimizza i guadagni con le nostre soluzioni AI
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                        <a href="#servizi" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 35px' }}>Scopri come</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
