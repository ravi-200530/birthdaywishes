function Particles({ count = 30, type = 'sparkle' }) {
    const [particles, setParticles] = React.useState([]);

    React.useEffect(() => {
        const newParticles = Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            duration: 3 + Math.random() * 5,
            delay: Math.random() * 5,
            size: Math.random() * (type === 'heart' ? 20 : 5) + 5,
            drift: (Math.random() - 0.5) * 100 + 'px',
            color: type === 'heart' 
                ? `rgba(255, ${100 + Math.random() * 100}, ${150 + Math.random() * 100}, ${0.4 + Math.random() * 0.4})`
                : `rgba(255, 255, 255, ${0.4 + Math.random() * 0.6})`
        }));
        setParticles(newParticles);
    }, [count, type]);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {particles.map(p => (
                <div
                    key={p.id}
                    className="particle absolute rounded-full"
                    style={{
                        left: `${p.left}%`,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        backgroundColor: type === 'sparkle' ? 'white' : 'transparent',
                        color: p.color,
                        boxShadow: type === 'sparkle' ? '0 0 10px white' : 'none',
                        fontSize: type === 'heart' ? `${p.size}px` : '0',
                        '--duration': `${p.duration}s`,
                        '--drift': p.drift,
                        animationDelay: `-${p.delay}s`
                    }}
                >
                    {type === 'heart' && '❤️'}
                </div>
            ))}
        </div>
    );
}