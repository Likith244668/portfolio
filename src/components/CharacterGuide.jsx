import { useEffect, useState, useRef } from 'react';
import './CharacterGuide.css';

const CharacterGuide = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentSection, setCurrentSection] = useState('hero');
    const [showSpeechBubble, setShowSpeechBubble] = useState(false);
    const [speechText, setSpeechText] = useState('');
    const [position, setPosition] = useState({ top: 'auto', bottom: '15%', left: 'auto', right: '5%' });
    const visitedSections = useRef(new Set()); // Track visited sections to show message only once

    const sectionMessages = {
        hero: "Hi! 👋 Welcome to my portfolio!",
        about: "Let me tell you about myself 🎯",
        skills: "Here are my technical skills 💪",
        projects: "Check out my work experience 🚀",
        contact: "Let's connect and collaborate! 📧"
    };

    // Define different positions for each section - character flies around!
    const sectionPositions = {
        hero: { top: 'auto', bottom: '12%', left: 'auto', right: '8%' },
        about: { top: '25%', bottom: 'auto', left: '8%', right: 'auto' },
        skills: { top: 'auto', bottom: '20%', left: 'auto', right: '6%' },
        projects: { top: '35%', bottom: 'auto', left: 'auto', right: '10%' },
        contact: { top: 'auto', bottom: '18%', left: '50%', right: 'auto', translateX: '-50%' }
    };

    useEffect(() => {
        // Character entrance animation - show welcome message only once
        const entranceTimer = setTimeout(() => {
            setIsVisible(true);
            visitedSections.current.add('hero');
            setTimeout(() => {
                setShowSpeechBubble(true);
                setSpeechText(sectionMessages.hero);
            }, 1000);
        }, 500);

        // Auto-hide welcome message after 4 seconds
        const hideTimer = setTimeout(() => {
            setShowSpeechBubble(false);
        }, 5500);

        return () => {
            clearTimeout(entranceTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    useEffect(() => {
        // Track scroll position to change section
        const handleScroll = () => {
            const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (const sectionId of sections) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        if (currentSection !== sectionId) {
                            setCurrentSection(sectionId);
                            setPosition(sectionPositions[sectionId] || sectionPositions.hero);

                            // Show message only if this section hasn't been visited
                            if (!visitedSections.current.has(sectionId)) {
                                visitedSections.current.add(sectionId);
                                setSpeechText(sectionMessages[sectionId]);
                                setShowSpeechBubble(true);

                                // Auto-hide after 3 seconds
                                setTimeout(() => {
                                    setShowSpeechBubble(false);
                                }, 3000);
                            }
                        }
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentSection]);

    const handleCharacterClick = () => {
        // On click, show current section message
        setShowSpeechBubble(true);
        setSpeechText(sectionMessages[currentSection] || "Thanks for visiting! 😊");

        setTimeout(() => {
            setShowSpeechBubble(false);
        }, 3000);
    };

    return (
        <div className={`character-guide ${isVisible ? 'visible' : ''}`}>
            {/* Character Container with Flying Animations */}
            <div
                className={`character-container section-${currentSection}`}
                onClick={handleCharacterClick}
                style={{
                    top: position.top,
                    bottom: position.bottom,
                    left: position.left,
                    right: position.right,
                    transform: position.translateX ? `translateX(${position.translateX})` : 'none'
                }}
            >
                {/* Character Image */}
                <div className="character-wrapper">
                    <img
                        src="/character-guide.png"
                        alt="Portfolio Guide"
                        className="character-image"
                    />
                    <div className="character-glow"></div>

                    {/* Sparkle Effects */}
                    <div className="sparkle sparkle-1"></div>
                    <div className="sparkle sparkle-2"></div>
                    <div className="sparkle sparkle-3"></div>
                </div>

                {/* Premium Speech Bubble */}
                {showSpeechBubble && (
                    <div className="speech-bubble">
                        <div className="bubble-content">
                            <p>{speechText}</p>
                        </div>
                        <div className="bubble-tail"></div>
                        <div className="bubble-shine"></div>
                    </div>
                )}

                {/* Click Indicator */}
                <div className="click-indicator">
                    <span>Click me!</span>
                </div>
            </div>
        </div>
    );
};

export default CharacterGuide;
