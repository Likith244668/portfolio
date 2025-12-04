import { useEffect, useState } from 'react';
import './SplashScreen.css';

const SplashScreen = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);
    const [stage, setStage] = useState('initial'); // initial -> loading -> complete

    useEffect(() => {
        // Stage 1: Initial reveal
        setTimeout(() => {
            setStage('loading');
        }, 300);

        // Progress animation
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 3;
            });
        }, 40);

        // Stage 2: Complete animation
        const completeTimer = setTimeout(() => {
            setStage('complete');
        }, 2200);

        // Stage 3: Fade out
        const fadeTimer = setTimeout(() => {
            setFadeOut(true);
        }, 2800);

        // Stage 4: Remove splash screen
        const removeTimer = setTimeout(() => {
            onComplete();
        }, 3500);

        return () => {
            clearInterval(interval);
            clearTimeout(completeTimer);
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, [onComplete]);

    return (
        <div className={`splash-screen ${fadeOut ? 'fade-out' : ''}`}>
            {/* Animated Background */}
            <div className="splash-background">
                <div className="gradient-mesh"></div>
                <div className="grid-overlay"></div>

                {/* Floating Particles */}
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 4}s`
                        }}
                    ></div>
                ))}
            </div>

            {/* Main Content */}
            <div className="splash-content">
                {/* Premium Logo Animation */}
                <div className={`logo-container stage-${stage}`}>
                    <div className="logo-ring ring-outer"></div>
                    <div className="logo-ring ring-middle"></div>
                    <div className="logo-ring ring-inner"></div>

                    <div className="logo-core">
                        <div className="logo-initials">
                            <span className="letter letter-l">L</span>
                            <span className="letter letter-k">K</span>
                        </div>
                        <div className="logo-shine"></div>
                    </div>

                    {/* Reveal Circle */}
                    <svg className="reveal-circle" viewBox="0 0 200 200">
                        <circle
                            cx="100"
                            cy="100"
                            r="90"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="2"
                            strokeDasharray="565"
                            strokeDashoffset={565 - (565 * progress) / 100}
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#6366f1" />
                                <stop offset="50%" stopColor="#8b5cf6" />
                                <stop offset="100%" stopColor="#ec4899" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* Welcome Text */}
                <div className={`welcome-text stage-${stage}`}>
                    <h1 className="welcome-title">
                        <span className="word">Welcome</span>
                        <span className="word">to</span>
                        <span className="word">Excellence</span>
                    </h1>
                    <p className="welcome-subtitle">Crafting Digital Experiences</p>
                </div>

                {/* Modern Progress Indicator */}
                <div className={`progress-section stage-${stage}`}>
                    <div className="progress-stats">
                        <span className="progress-label">Loading Portfolio</span>
                        <span className="progress-percentage">{progress}%</span>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar-track">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${progress}%` }}
                            >
                                <div className="progress-glow"></div>
                            </div>
                        </div>
                    </div>

                    {/* Loading Dots */}
                    <div className="loading-dots">
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                    </div>
                </div>
            </div>

            {/* Corner Decorations */}
            <div className="corner-decoration top-left"></div>
            <div className="corner-decoration top-right"></div>
            <div className="corner-decoration bottom-left"></div>
            <div className="corner-decoration bottom-right"></div>
        </div>
    );
};

export default SplashScreen;
