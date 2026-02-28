import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const testimonials = [
        {
            name: "Alessandro Fontana",
            role: "Titolare, Officina Meccanica Fontana",
            text: "L'IA di Autobiz gestisce tutti i nostri appuntamenti via chat. Non perdiamo più una richiesta mentre siamo occupati in officina, un cambio di passo incredibile.",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop"
        },
        {
            name: "Dott. Roberto Moretti",
            role: "Direttore, Studio Medico Moretti",
            text: "La Segretaria AI risponde 24/7 alle domande dei pazienti per prenotazioni e info di base. Professionalità e competenza tecnica di altissimo livello.",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop"
        },
        {
            name: "Elena Gatti",
            role: "Proprietaria, Boutique Gatti",
            text: "Automatizzare le risposte alle domande frequenti sui social ci ha permesso di concentrarci solo sulla vendita. Un supporto indispensabile per una piccola attività.",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop"
        },
        {
            name: "Marco Pozzi",
            role: "CEO, Pozzi Forniture Edili",
            text: "Grazie all'automazione dei processi d'ordine, abbiamo ridotto gli errori del 40%. La tecnologia di Autobiz è diventata il cuore della nostra logistica.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop"
        },
        {
            name: "Sofia Riva",
            role: "Marketing Manager, Ristorante Da Dante",
            text: "Il sistema di prenotazione AI è incredibile. Riconosce i clienti abituali e gestisce i tavoli senza che io debba mai alzare il telefono durante il servizio.",
            avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=150&h=150&auto=format&fit=crop"
        },
        {
            name: "Fabio Serra",
            role: "Fondatore, Serra Consulting",
            text: "Cercavo un modo per scalare la mia consulenza e Autobiz ha creato un assistente AI che risponde esattamente come farei io. Tecnologia sorprendente.",
            avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&h=150&auto=format&fit=crop"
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
                    minHeight: '400px', // Reduced from 520px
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
                                x: { type: "spring", stiffness: 500, damping: 40 }, // Increased stiffness for speed
                                opacity: { duration: 0.2 } // Faster fade
                            }}
                            style={{
                                width: '100%',
                                padding: 'clamp(25px, 8vw, 60px)',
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
                                alignItems: 'center',
                                gap: '15px'
                            }}>
                                <img
                                    src={testimonials[currentIndex].avatar}
                                    alt={testimonials[currentIndex].name}
                                    style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '25px',
                                        objectFit: 'cover',
                                        boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                                    }}
                                />
                                <div>
                                    <h4 style={{ fontSize: '1.2rem', color: 'var(--dark)', fontWeight: 700, margin: '0 0 5px 0' }}>
                                        {testimonials[currentIndex].name}
                                    </h4>
                                    <p style={{ fontSize: '1rem', color: 'var(--primary)', fontWeight: 500, margin: 0 }}>
                                        {testimonials[currentIndex].role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div
                        className="testimonial-nav-container"
                        style={{
                            position: 'absolute',
                            width: 'calc(100% + 120px)', // Pushing arrows further out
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
                    marginTop: '40px'
                }}>
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                setDirection(i > currentIndex ? 1 : -1);
                                setCurrentIndex(i);
                            }}
                            style={{
                                width: currentIndex === i ? '40px' : '12px',
                                height: '6px',
                                borderRadius: '3px',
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
                        min-height: 380px !important;
                    }
                    .carousel-nav-btn {
                        width: 45px !important;
                        height: 45px !important;
                    }
                    .testimonial-nav-container {
                        width: calc(100% + 30px) !important;
                        left: -15px !important;
                        display: flex !important;
                        position: absolute !important;
                        margin-top: 0 !important;
                    }
                }

                @media (max-width: 480px) {
                    .testimonial-nav-container {
                        width: calc(100% + 20px) !important;
                        left: -10px !important;
                    }
                    .carousel-nav-btn {
                        width: 40px !important;
                        height: 40px !important;
                    }
                }            `}</style>
        </section>
    );
};

export default Testimonials;
