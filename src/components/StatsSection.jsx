import React, { useState, useEffect, useRef } from 'react';

const Counter = ({ end, duration, label, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const increment = end / (duration / 16); // 60fps approx
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isVisible, end, duration]);

    return (
        <div ref={countRef} style={{
            textAlign: 'center',
            padding: '40px 20px',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1)' : 'scale(0.8)',
            transition: 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            backgroundColor: 'white',
            borderRadius: '24px',
            boxShadow: isVisible ? '0 20px 40px rgba(0, 82, 204, 0.05)' : 'none'
        }}>
            <div style={{
                fontSize: 'clamp(3rem, 6vw, 4.5rem)',
                fontWeight: 900,
                color: isVisible ? 'var(--primary)' : '#ccc',
                marginBottom: '15px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'baseline',
                gap: '2px',
                transition: 'color 1s ease'
            }}>
                <span style={{
                    background: 'linear-gradient(45deg, var(--primary), var(--primary-light))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: isVisible ? 'drop-shadow(0 10px 10px rgba(0,82,204,0.1))' : 'none'
                }}>
                    {count.toLocaleString('it-IT')}
                </span>
                <span style={{ fontSize: '2rem', color: 'var(--primary-light)' }}>{suffix}</span>
            </div>
            <div style={{
                fontSize: '1.2rem',
                color: 'var(--text-main)',
                fontWeight: 600,
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                opacity: isVisible ? 0.8 : 0,
                transition: 'opacity 1s ease 0.5s'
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
                    <Counter end={2000} duration={2000} label="Clienti Soddisfatti" suffix="+" />
                    <Counter end={45} duration={2000} label="Riduzione Costi" suffix="%" />
                    <Counter end={800} duration={2000} label="Ore mensili risparmiate" suffix="+" />
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
