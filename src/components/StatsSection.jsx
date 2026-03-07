import React from 'react';

const Counter = ({ end, label, suffix = "" }) => {
    return (
        <div style={{
            textAlign: 'center',
            padding: '40px 20px',
            opacity: 1,
            transform: 'scale(1)',
            backgroundColor: 'white',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(0, 82, 204, 0.05)'
        }}>
            <div style={{
                fontSize: 'clamp(3rem, 6vw, 4.5rem)',
                fontWeight: 900,
                color: 'var(--primary)',
                marginBottom: '15px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'baseline',
                gap: '2px'
            }}>
                <span style={{
                    background: 'linear-gradient(45deg, var(--primary), var(--primary-light))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 10px 10px rgba(0,82,204,0.1))'
                }}>
                    {end.toLocaleString('it-IT')}
                </span>
                <span style={{ fontSize: '2rem', color: 'var(--primary-light)' }}>{suffix}</span>
            </div>
            <div style={{
                fontSize: '1.2rem',
                color: 'var(--text-main)',
                fontWeight: 600,
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                opacity: 0.8
            }}>
                {label}
            </div>
        </div>
    );
};

const StatsSection = () => {
    return (
        <section className="section" style={{
            background: 'linear-gradient(180deg, #f8faff 0%, #eef5ff 100%)',
            position: 'relative',
            padding: '120px 0'
        }}>
            <div className="container">
                <h2 className="text-center" style={{
                    marginBottom: '60px',
                    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                    color: 'var(--primary)',
                    fontWeight: 800
                }}>
                    Perché conviene:
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '20px',
                }}>
                    <Counter end={2000} label="Clienti Soddisfatti" suffix="+" />
                    <Counter end={45} label="Riduzione Costi" suffix="%" />
                    <Counter end={800} label="Ore mensili risparmiate" suffix="+" />
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
