import React from 'react';
import { Shield, Clock, Target, Headset } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <Shield />,
            title: "Affidabilità e competenza",
            desc: "Anni di esperienza nell'integrazione di sistemi avanzati."
        },
        {
            icon: <Clock />,
            title: "Risparmio di tempo e soldi",
            desc: "Riduci le attività manuali e ottimizza le risorse."
        },
        {
            icon: <Target />,
            title: "Soluzioni su misura",
            desc: "Non crediamo nel 'taglia unica'. Ogni business è unico."
        },
        {
            icon: <Headset />,
            title: "Supporto e assistenza",
            desc: "Siamo sempre al tuo fianco per ogni necessità tecnica."
        }
    ];

    return (
        <section id="perche-noi" className="section" style={{ backgroundColor: 'var(--white)' }}>
            <div className="container">
                <h2 className="text-center" style={{ marginBottom: '60px', fontSize: '2.5rem', color: 'var(--primary)' }}>
                    Perché scegliere Autobiz?
                </h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '30px'
                }}>
                    {features.map((f, i) => (
                        <div key={i} className="feature-card" style={{
                            padding: '40px 30px',
                            borderRadius: 'var(--radius)',
                            border: '1px solid #eee',
                            transition: 'var(--transition)',
                            textAlign: 'center'
                        }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                margin: '0 auto 20px',
                                backgroundColor: 'rgba(0, 82, 204, 0.1)',
                                color: 'var(--primary)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {f.icon}
                            </div>
                            <h3 style={{ marginBottom: '15px', color: 'var(--dark)' }}>{f.title}</h3>
                            <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-light);
        }
      `}</style>
        </section>
    );
};

export default WhyChooseUs;
