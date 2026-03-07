import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const testimonials = [
        {
            name: "Alessandro Fontana",
            role: "Titolare Officina",
            text: "La Segretaria AI gestisce tutti i nostri appuntamenti via chat anche quando siamo sotto un'auto. Non perdiamo più una richiesta, un cambio di passo incredibile."
        },
        {
            name: "Marco Pozzi",
            role: "CEO Logistica Srl",
            text: "Grazie all'Automazione dei Processi abbiamo eliminato le attività ripetitive che bloccavano il team. Ora siamo molto più veloci e precisi negli ordini."
        },
        {
            name: "Dott. Roberto Moretti",
            role: "Direttore Studio Medico",
            text: "La nostra Segretaria AI è sempre disponibile, 24/7. Risponde ai pazienti e fissa le visite in totale autonomia, garantendo una professionalità impeccabile."
        },
        {
            name: "Elena Gatti",
            role: "Proprietaria Boutique",
            text: "Cercavamo una soluzione per un problema specifico di gestione scorte e Autobiz ha creato una soluzione personalizzata che ha risolto ogni grattacapo."
        },
        {
            name: "Fabio Serra",
            role: "Fondatore Consulenza",
            text: "L'automazione dei processi aziendali ci ha permesso di scalare senza aumentare il personale. L'IA gestisce i flussi di lavoro in modo perfetto."
        },
        {
            name: "Sofia Riva",
            role: "Manager Ristorante",
            text: "Non dobbiamo più alzare il telefono durante il servizio. La Segretaria AI prende le prenotazioni e risponde alle domande dei clienti istantaneamente."
        },
        {
            name: "Giulia Bianchi",
            role: "Responsabile Operations",
            text: "La soluzione personalizzata creata per il nostro workflow è stata la chiave della nostra crescita. Un'AI cucita su misura per le nostre reali necessità."
        },
        {
            name: "Luca Verdi",
            role: "Imprenditore Tech",
            text: "Automatizzare le attività ripetitive con l'AI ha liberato il nostro team creativo. Autobiz ha capito subito come ottimizzare ogni singolo processo."
        },
        {
            name: "Marta Neri",
            role: "Direttrice Hotel",
            text: "La Segretaria AI è il cuore del nostro customer care. Gestisce richieste e prenotazioni in 5 lingue diverse, sempre gentile e impeccabile."
        },
        {
            name: "Giorgio Russo",
            role: "Studio Professionale",
            text: "Abbiamo risolto un problema di smistamento lead con una soluzione personalizzata di Autobiz. Tecnologia all'avanguardia per un business moderno."
        }
    ];

    const slideVariants = {
        enter: (direction) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 300 : -300,
            opacity: 0
        })
    };

    const next = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimonianze" className="section" style={{
            backgroundColor: '#f8faff',
            padding: '120px 0',
            overflow: 'hidden'
        }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: '80px' }}>
                    <h2 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                        color: 'var(--primary)',
                        marginBottom: '20px',
                        fontWeight: 800,
                        letterSpacing: '-1px'
                    }}>
                        Cosa dicono i nostri clienti
                    </h2>
                    <div style={{
                        width: '80px',
                        height: '4px',
                        backgroundColor: 'var(--primary)',
                        margin: '0 auto 20px',
                        borderRadius: '2px'
                    }}></div>
                </div>

                <div className="testimonial-wrapper" style={{
                    maxWidth: '850px',
                    margin: '0 auto',
                    position: 'relative',
                    minHeight: '350px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <AnimatePresence mode="popLayout" custom={direction}>
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 500, damping: 40 },
                                opacity: { duration: 0.2 }
                            }}
                            style={{
                                width: '100%',
                                padding: 'clamp(30px, 8vw, 60px)',
                                borderRadius: '35px',
                                backgroundColor: 'white',
                                boxShadow: '0 30px 60px rgba(0, 82, 204, 0.08)',
                                border: '1px solid rgba(0, 82, 204, 0.05)',
                                textAlign: 'center',
                                position: 'relative'
                            }}
                        >
                            <div style={{
                                display: 'inline-flex',
                                backgroundColor: 'rgba(0, 82, 204, 0.05)',
                                padding: '20px',
                                borderRadius: '50%',
                                color: 'var(--primary)',
                                marginBottom: '30px'
                            }}>
                                <Quote size={32} fill="currentColor" />
                            </div>

                            <p style={{
                                color: 'var(--text-main)',
                                fontSize: 'clamp(1.1rem, 2vw, 1.40rem)',
                                fontStyle: 'italic',
                                lineHeight: '1.7',
                                marginBottom: '40px'
                            }}>
                                "{testimonials[currentIndex].text}"
                            </p>

                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                            }}>
                                <h4 style={{ fontSize: '1.2rem', color: 'var(--dark)', fontWeight: 700, margin: '0 0 5px 0' }}>
                                    {testimonials[currentIndex].name}
                                </h4>
                                <p style={{ fontSize: '1rem', color: 'var(--primary)', fontWeight: 500, margin: 0 }}>
                                    {testimonials[currentIndex].role}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div
                        className="testimonial-nav-container"
                        style={{
                            position: 'absolute',
                            width: 'calc(100% + 120px)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            left: '-60px',
                            zIndex: 10,
                            pointerEvents: 'none'
                        }}>
                        <button
                            onClick={prev}
                            style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                border: 'none',
                                boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'var(--primary)',
                                pointerEvents: 'auto',
                                transition: 'all 0.3s ease'
                            }}
                            className="carousel-nav-btn"
                        >
                            <ChevronLeft size={28} />
                        </button>

                        <button
                            onClick={next}
                            style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                border: 'none',
                                boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'var(--primary)',
                                pointerEvents: 'auto',
                                transition: 'all 0.3s ease'
                            }}
                            className="carousel-nav-btn"
                        >
                            <ChevronRight size={28} />
                        </button>
                    </div>
                </div>

                {/* Dots */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '12px',
                    marginTop: '40px',
                    flexWrap: 'wrap'
                }}>
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                setDirection(i > currentIndex ? 1 : -1);
                                setCurrentIndex(i);
                            }}
                            style={{
                                width: currentIndex === i ? '24px' : '8px',
                                height: '8px',
                                borderRadius: '4px',
                                border: 'none',
                                backgroundColor: currentIndex === i ? 'var(--primary)' : 'rgba(0, 82, 204, 0.15)',
                                cursor: 'pointer',
                                transition: 'all 0.4s ease'
                            }}
                        />
                    ))}
                </div>
            </div>

            <style>{`
                .carousel-nav-btn:hover {
                    transform: scale(1.1);
                    background-color: var(--primary) !important;
                    color: white !important;
                }
                
                @media (max-width: 1024px) {
                    .carousel-nav-btn {
                        width: 50px !important;
                        height: 50px !important;
                    }
                    .testimonial-nav-container {
                        width: calc(100% + 40px) !important;
                        left: -20px !important;
                    }
                }

                @media (max-width: 768px) {
                    .section#testimonianze {
                        padding: 60px 0 !important;
                    }
                    .testimonial-wrapper {
                        min-height: 400px !important;
                    }
                    .carousel-nav-btn {
                        width: 45px !important;
                        height: 45px !important;
                    }
                    .testimonial-nav-container {
                        width: calc(100% + 30px) !important;
                        left: -15px !important;
                    }
                }

                @media (max-width: 480px) {
                    .testimonial-wrapper {
                        min-height: 450px !important;
                    }
                    .testimonial-nav-container {
                        width: calc(100% + 20px) !important;
                        left: -10px !important;
                    }
                    .carousel-nav-btn {
                        width: 40px !important;
                        height: 40px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
