import React from 'react';
import { Bot, Zap, MessageSquare } from 'lucide-react';

const Services = () => {
    const services = [
        {
            icon: <Bot size={40} />,
            title: "Automazione Processi",
            desc: "Sei stanco di compiere attività ripetitive? Noi le possiamo automatizzare con l'AI."
        },
        {
            icon: <MessageSquare size={40} />,
            title: "Segretaria AI",
            desc: "Sostituisci la segreteria tradizionale: gestisce appuntamenti, risponde ai clienti ed è sempre disponibile. Una soluzione 24/7 totalmente personalizzabile."
        },
        {
            icon: <Zap size={40} />,
            title: "Soluzione personalizzata",
            desc: "Creiamo una soluzione AI personalizzata per un problema ben specifico che fa al caso tuo."
        }
    ];

    return (
        <section id="servizi" className="section" style={{ backgroundColor: 'var(--secondary)' }}>
            <div className="container">
                <h2 className="text-center" style={{ marginBottom: '60px', fontSize: '2.5rem', color: 'var(--primary)' }}>
                    Le nostre soluzioni AI:
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '25px'
                }}>
                    {services.map((s, i) => (
                        <div key={i} className="service-card" style={{
                            backgroundColor: 'var(--white)',
                            padding: 'clamp(30px, 5vw, 50px) clamp(20px, 5vw, 40px)',
                            borderRadius: '20px',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'var(--transition)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '25px' }}>
                                {s.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--dark)' }}>{s.title}</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>{s.desc}</p>
                        </div>
                    ))}
                </div>

            </div>

            <style>{`
        .service-card:hover {
          transform: translateY(-15px);
          box-shadow: 0 30px 60px rgba(0, 82, 204, 0.1);
        }
      `}</style>
        </section>
    );
};

export default Services;
