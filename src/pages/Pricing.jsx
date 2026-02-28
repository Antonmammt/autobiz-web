import React, { useEffect } from 'react';
import { Check, Sparkles } from 'lucide-react';

const Pricing = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{
            paddingTop: '100px', // Further reduced for mobile
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #f8faff 0%, #eef5ff 100%)',
            paddingBottom: '40px'
        }}>
            <div className="container" style={{ padding: '0 15px' }}>
                <div className="text-center animate-fade-up" style={{ marginBottom: '30px' }}>
                    <h1 style={{
                        fontSize: 'clamp(1.8rem, 5vw, 3rem)',
                        color: 'var(--primary)',
                        marginBottom: '10px'
                    }}>
                        Un solo piano, tutto incluso
                    </h1>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--text-muted)',
                        maxWidth: '700px',
                        margin: '0 auto'
                    }}>
                        Nessuna struttura complicata. Un solo piano di abbonamento per trasformare il tuo business con la potenza dell'intelligenza artificiale.
                    </p>
                </div>

                <div className="animate-fade-up" style={{
                    display: 'flex',
                    justifyContent: 'center',
                    maxWidth: '850px',
                    margin: '0 auto',
                    padding: '0 5px'
                }}>
                    {/* PIANO PREMIUM */}
                    <div style={{
                        flex: '1',
                        minWidth: '0', // Allow shrink below 280
                        width: '100%',
                        maxWidth: '420px',
                        backgroundColor: 'white',
                        borderRadius: '35px',
                        padding: 'clamp(30px, 5vw, 40px) clamp(20px, 5vw, 30px)',
                        boxShadow: '0 30px 60px rgba(0, 82, 204, 0.1)',
                        border: '1px solid rgba(0, 82, 204, 0.05)',
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column'
                    }}>
                        <div style={{ marginBottom: '25px', textAlign: 'center' }}>
                            <div style={{
                                fontSize: '1.8rem',
                                fontWeight: 900,
                                color: 'var(--primary)',
                                marginBottom: '5px',
                                letterSpacing: '-1px'
                            }}>
                                Tutto in uno
                            </div>
                            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '5px' }}>
                                <span style={{ fontSize: '3.5rem', fontWeight: 900, color: 'var(--dark)' }}>€50</span>
                                <span style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>/mese</span>
                            </div>
                        </div>

                        <div style={{
                            textAlign: 'left',
                            marginBottom: '15px',
                            fontSize: '1rem',
                            fontWeight: 700,
                            color: 'var(--dark)'
                        }}>
                            Cosa include:
                        </div>

                        <ul style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: '0 0 30px 0',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '15px', // Reduced gap
                            flex: 1
                        }}>
                            {[
                                "Soluzione personalizzata",
                                "Assistenza 24/7",
                                "Aggiornamenti frequenti",
                                "Tutorial all'utilizzo",
                                "Disdici quando vuoi"
                            ].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        backgroundColor: 'rgba(0, 82, 204, 0.1)',
                                        padding: '5px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        color: 'var(--primary)'
                                    }}>
                                        <Check size={18} strokeWidth={3} />
                                    </div>
                                    <span style={{ color: 'var(--text-main)', fontWeight: 500, fontSize: '1rem' }}>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <a href="https://wa.me/393508555654" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{
                            width: '100%',
                            textAlign: 'center',
                            fontSize: '1.1rem',
                            padding: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            boxShadow: '0 10px 20px rgba(0, 82, 204, 0.15)',
                            borderRadius: '15px'
                        }}>
                            Inizia Ora
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Pricing;
