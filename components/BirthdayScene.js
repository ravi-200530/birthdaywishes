function BirthdayScene() {
    const [stage, setStage] = React.useState('initial'); // initial, opening, celebration
    const [teddyIndex, setTeddyIndex] = React.useState(-1); // -1: no teddies yet
    const [kissMark, setKissMark] = React.useState(false);
    
    // Assets
    const giftBoxUrl = "https://www.citypng.com/public/uploads/preview/hd-pink-cute-realistic-gift-box-transparent-png-70408169512373956csri1xyz.png";
    const teddyHugUrl = "https://png.pngtree.com/png-vector/20250408/ourlarge/pngtree-cute-teddy-bear-hugging-a-heart-expressing-warmth-and-love-png-image_15896838.png";
    const teddyHoldUrl = "https://static.vecteezy.com/system/resources/thumbnails/019/081/029/small_2x/cute-teddy-bear-holding-heart-cartoon-isolated-on-a-transparent-background-valentines-day-card-romantic-elements-hand-drawn-illustration-png.png";
    
    // Teddy definitions for sequence
    const teddies = [
        { type: 'hug', text: "Big Hug!", action: 'scale-up' },
        { type: 'kiss', text: "Muah! 💋", action: 'kiss' },
        { type: 'hold', text: "For You ❤️", action: 'slide-up' },
        { type: 'shy', text: "You're Cute 😊", action: 'peek' },
        { type: 'fly', text: "Woohoo! ✨", action: 'spin-fly' },
        { type: 'love', text: "Love You!", action: 'pulse' },
        { type: 'final', text: "Happy Birthday!", action: 'float' }
    ];

    const openGift = () => {
        if (stage !== 'initial') return;
        setStage('opening');
        setTimeout(() => {
            setStage('celebration');
            startTeddySequence();
        }, 1500); // Time for box opening animation
    };

    const startTeddySequence = () => {
        let current = 0;
        const interval = setInterval(() => {
            setTeddyIndex(prev => {
                const next = prev + 1;
                if (next === 1) setKissMark(true); // Teddy 2 (index 1) gives kiss
                if (next >= teddies.length - 1) clearInterval(interval);
                return next;
            });
        }, 3000); // New teddy every 3 seconds
    };

    return (
        <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-pink-200 via-purple-200 to-rose-100 flex flex-col items-center justify-center">
            {/* Background Pattern Text */}
            <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none select-none font-dancing text-4xl text-pink-700">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="absolute whitespace-nowrap" style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        transform: `rotate(${Math.random() * 40 - 20}deg)`,
                        filter: 'blur(2px)'
                    }}>
                        Happy Birthday Charuu
                    </div>
                ))}
            </div>

            <Particles count={60} type="heart" />

            {/* Main Content */}
            <div className="z-10 text-center relative w-full h-full flex flex-col items-center justify-center">
                
                {/* Header Text */}
                <div className={`transition-all duration-1000 ${stage === 'celebration' ? 'scale-75 -translate-y-[30vh]' : ''}`}>
                    <h1 className="text-5xl md:text-7xl font-dancing font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 drop-shadow-lg animate-pulse-glow p-4">
                        Happy Birthday Charuu ❤️
                    </h1>
                </div>

                {/* Gift Box Stage */}
                {stage === 'initial' && (
                    <div className="mt-10 animate-float">
                        <button 
                            onClick={openGift}
                            className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full text-white font-poppins font-bold text-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                Click Me <span className="text-2xl">❤️</span>
                            </span>
                            <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full"></div>
                        </button>
                    </div>
                )}

                {/* Opening Animation */}
                {stage === 'opening' && (
                    <div className="relative mt-10">
                        <img 
                            src={giftBoxUrl} 
                            className="w-64 h-64 object-contain animate-bounce"
                            style={{ animationDuration: '1s' }}
                            alt="Gift Box"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-full h-full bg-yellow-100 rounded-full opacity-0 animate-ping" style={{ animationDuration: '0.5s', animationDelay: '1s' }}></div>
                        </div>
                    </div>
                )}

                {/* Teddies Stage */}
                {stage === 'celebration' && (
                    <div className="absolute inset-0 pointer-events-none">
                        {/* Kiss Mark on Screen */}
                        {kissMark && (
                            <div className="absolute top-1/3 right-1/4 text-6xl opacity-80 rotate-12 drop-shadow-xl animate-pulse text-red-600" style={{ fontFamily: 'Arial' }}>
                                💋
                            </div>
                        )}

                        {/* Teddies rendering */}
                        {teddies.map((teddy, index) => {
                            if (index > teddyIndex) return null;
                            const isCurrent = index === teddyIndex;
                            
                            // Define styles for each teddy action
                            let animStyle = {};
                            let posStyle = {};

                            if (teddy.type === 'hug') {
                                posStyle = { bottom: '20%', left: '50%', transform: 'translateX(-50%)' };
                                animStyle = { animation: 'popIn 1s ease-out forwards' };
                            } else if (teddy.type === 'kiss') {
                                posStyle = { top: '30%', right: '20%' };
                                animStyle = { animation: 'slideInRight 1s ease-out forwards' };
                            } else if (teddy.type === 'fly') {
                                posStyle = { top: '20%', left: '20%' };
                                animStyle = { animation: 'spinFly 4s linear infinite' };
                            } else {
                                // Random positions for others
                                posStyle = { 
                                    top: `${30 + (index * 10) % 40}%`, 
                                    left: `${20 + (index * 15) % 60}%` 
                                };
                                animStyle = { animation: 'float 3s ease-in-out infinite' };
                            }

                            return (
                                <div 
                                    key={index}
                                    className={`absolute transition-all duration-1000 ${isCurrent ? 'z-20 scale-110' : 'z-10 opacity-60 scale-90'}`}
                                    style={posStyle}
                                >
                                    <div style={animStyle} className="flex flex-col items-center">
                                        <img 
                                            src={index % 2 === 0 ? teddyHugUrl : teddyHoldUrl} 
                                            className="w-40 h-40 md:w-56 md:h-56 object-contain drop-shadow-2xl"
                                            alt="Teddy"
                                        />
                                        {isCurrent && (
                                            <div className="bg-white/90 px-4 py-2 rounded-xl mt-2 font-dancing text-2xl text-pink-600 shadow-md animate-bounce">
                                                {teddy.text}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Final Footer */}
                 {stage === 'celebration' && teddyIndex >= 3 && (
                    <div className="absolute bottom-10 w-full text-center z-50 animate-fade-in">
                        <p className="font-poppins text-pink-800 font-semibold bg-white/50 inline-block px-6 py-2 rounded-full backdrop-blur-sm shadow-sm">
                            Make a wish! ✨
                        </p>
                    </div>
                )}
            </div>

            <style>{`
                @keyframes popIn {
                    0% { transform: translate(-50%, 100%) scale(0); }
                    60% { transform: translate(-50%, -10%) scale(1.1); }
                    100% { transform: translate(-50%, 0) scale(1); }
                }
                @keyframes slideInRight {
                    0% { transform: translateX(100%); opacity: 0; }
                    100% { transform: translateX(0); opacity: 1; }
                }
                @keyframes spinFly {
                    0% { transform: rotate(0deg) translate(0,0); }
                    25% { transform: rotate(10deg) translate(20px, -20px); }
                    50% { transform: rotate(0deg) translate(0, -40px); }
                    75% { transform: rotate(-10deg) translate(-20px, -20px); }
                    100% { transform: rotate(0deg) translate(0,0); }
                }
                .animate-fade-in {
                    animation: fadeIn 2s ease-in forwards;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
}