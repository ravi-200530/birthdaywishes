function RocketScene({ onComplete }) {
    const [status, setStatus] = React.useState('idle'); // idle, flying, caught, exploded
    const [position, setPosition] = React.useState({ x: 50, y: 50 });
    const [rotation, setRotation] = React.useState(0);
    const animationRef = React.useRef();
    const startTimeRef = React.useRef();

    const rocketUrl = "https://png.pngtree.com/png-clipart/20220404/original/pngtree-paper-rocket-cartoon-vector-png-image_7510672.png";

    const launchRocket = () => {
        if (status !== 'idle') return;
        setStatus('flying');
        startTimeRef.current = Date.now();
        animate();
    };

    const animate = () => {
        const elapsed = Date.now() - startTimeRef.current;
        const t = (elapsed / 5000) % 1; // 5 seconds per loop

        // Circular motion
        const radius = 35; // % of screen
        const centerX = 50;
        const centerY = 50;
        
        const angle = t * Math.PI * 2 - Math.PI / 2; // Start from top
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        
        // Calculate rotation based on tangent
        const nextT = t + 0.01;
        const nextAngle = nextT * Math.PI * 2 - Math.PI / 2;
        const nextX = centerX + radius * Math.cos(nextAngle);
        const nextY = centerY + radius * Math.sin(nextAngle);
        
        const dx = nextX - x;
        const dy = nextY - y;
        const rot = Math.atan2(dy, dx) * (180 / Math.PI) + 90; // +90 to align rocket tip

        setPosition({ x, y });
        setRotation(rot);
        
        animationRef.current = requestAnimationFrame(animate);
    };

    const catchRocket = (e) => {
        e.stopPropagation();
        if (status !== 'flying') return;
        
        cancelAnimationFrame(animationRef.current);
        setStatus('caught');
        
        // Explosion effect delay
        setTimeout(() => {
            setStatus('exploded');
            setTimeout(() => {
                // Wait for explosion to finish then notify parent
                 // But wait, requirements say "Swipe to see surprise" after explosion
                 // So we stay in 'exploded' state until swipe
            }, 2000);
        }, 500);
    };

    // Swipe handling
    const [touchStart, setTouchStart] = React.useState(null);
    const [touchEnd, setTouchEnd] = React.useState(null);

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    }

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    }

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;
        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > 50;
        const isRightSwipe = distance < -50;
        if (isLeftSwipe || isRightSwipe) {
            if (status === 'exploded') {
                onComplete();
            }
        }
    }
    
    // Mouse swipe simulation
    const [isDragging, setIsDragging] = React.useState(false);
    const onMouseDown = (e) => {
        setTouchStart(e.clientX);
        setIsDragging(true);
    }
    const onMouseMove = (e) => {
        if (isDragging) setTouchEnd(e.clientX);
    }
    const onMouseUp = () => {
        setIsDragging(false);
        onTouchEnd();
    }

    React.useEffect(() => {
        return () => cancelAnimationFrame(animationRef.current);
    }, []);

    return (
        <div 
            className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-orange-50"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
        >
            <Particles count={40} type="sparkle" />
            
            {status === 'idle' && (
                <div className="z-10 flex flex-col items-center animate-float">
                    <img 
                        src={rocketUrl} 
                        className="w-32 h-32 md:w-48 md:h-48 object-contain cursor-pointer transition-transform hover:scale-110 duration-500 drop-shadow-xl"
                        onClick={launchRocket}
                        alt="Rocket"
                    />
                    <h2 className="mt-8 text-3xl font-dancing font-bold text-pink-500 animate-pulse-glow text-shadow-glow cursor-pointer" onClick={launchRocket}>
                        Click to Launch
                    </h2>
                </div>
            )}

            {status === 'flying' && (
                <>
                    <div 
                        className="absolute w-24 h-24 md:w-32 md:h-32 transition-transform duration-100 ease-linear cursor-pointer z-20"
                        style={{
                            left: `${position.x}%`,
                            top: `${position.y}%`,
                            transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                            filter: 'drop-shadow(0 0 15px rgba(255,165,0,0.6))'
                        }}
                        onClick={catchRocket}
                    >
                         <img src={rocketUrl} className="w-full h-full object-contain" alt="Flying Rocket" />
                         {/* Rocket trail */}
                         <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-2 h-20 bg-gradient-to-t from-transparent to-orange-400 opacity-60 blur-sm rounded-full"></div>
                    </div>
                    <h2 className="absolute bottom-10 text-3xl font-dancing font-bold text-purple-600 text-shadow-glow animate-pulse">
                        Catch the Rocket!
                    </h2>
                </>
            )}

            {(status === 'caught' || status === 'exploded') && (
                <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                    {/* Explosion hearts */}
                    {status === 'exploded' && Array.from({ length: 50 }).map((_, i) => (
                        <div 
                            key={i}
                            className="absolute text-2xl"
                            style={{
                                left: '50%',
                                top: '50%',
                                transform: `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`,
                                animation: `explode 1.5s ease-out forwards`,
                                '--tx': `${(Math.random() - 0.5) * window.innerWidth}px`,
                                '--ty': `${(Math.random() - 0.5) * window.innerHeight}px`,
                                color: ['#ff6b6b', '#ffb7b2', '#ff9ff3'][Math.floor(Math.random() * 3)]
                            }}
                        >
                            ❤️
                        </div>
                    ))}
                    <style>{`
                        @keyframes explode {
                            0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                            100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.5); opacity: 0; }
                        }
                    `}</style>
                </div>
            )}

            {status === 'exploded' && (
                <div className="absolute inset-0 flex items-center justify-center bg-pink-500/10 backdrop-blur-[2px] transition-all duration-1000 z-40">
                    <div className="text-center animate-float">
                        <div className="text-6xl mb-4">✨</div>
                        <h2 className="text-4xl font-dancing font-bold text-white text-shadow-glow">
                            Swipe to see a surprise
                        </h2>
                         <div className="mt-8 animate-bounce opacity-80">
                            <div className="icon-arrow-right text-4xl text-white drop-shadow-md inline-block"></div>
                            <div className="icon-arrow-left text-4xl text-white drop-shadow-md inline-block ml-4"></div>
                        </div>
                        <p className="text-white/80 mt-2 font-poppins text-sm">(or drag with mouse)</p>
                    </div>
                    <Particles count={50} type="heart" />
                </div>
            )}
        </div>
    );
}