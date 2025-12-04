import { useRef } from 'react';
import Card3D from './effects/Card3D';
import './Contact.css';

const Contact = () => {
    const cardRefs = useRef([]);

    const handleMagneticEffect = (e, index) => {
        const card = cardRefs.current[index];
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        const moveX = x * 0.15;
        const moveY = y * 0.15;

        card.style.transform = `translate(${moveX}px, ${moveY}px)`;
    };

    const resetMagnetic = (index) => {
        const card = cardRefs.current[index];
        if (card) {
            card.style.transform = 'translate(0, 0)';
        }
    };

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <div className="contact-header">
                    <h2 className="section-title-premium">
                        Let's Build Something
                        <span className="gradient-text"> Amazing Together</span>
                    </h2>
                    <p className="contact-subtitle">
                        Ready to bring your next project to life? I'm always excited to discuss new opportunities,
                        collaborate on innovative ideas, or just have a chat about technology.
                    </p>
                </div>

                <div className="bento-grid">
                    {/* Main Contact Card */}
                    <Card3D className="bento-item main-contact glass-card">
                        <div className="contact-hero">
                            <div className="icon-wrapper">
                                <div className="icon-glow"></div>
                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            </div>
                            <h3>Primary Contact</h3>
                            <a href="mailto:gangisettylikithkalyan@gmail.com" className="contact-link">
                                gangisettylikithkalyan@gmail.com
                            </a>
                            <p className="response-time">⚡ Replies within 24 hours</p>
                        </div>
                    </Card3D>

                    {/* LinkedIn Card */}
                    <div
                        className="bento-item linkedin-card glass-card magnetic"
                        ref={el => cardRefs.current[0] = el}
                        onMouseMove={(e) => handleMagneticEffect(e, 0)}
                        onMouseLeave={() => resetMagnetic(0)}
                    >
                        <a href="https://linkedin.com/in/likith-kalyan-gangisetty-0aba04266" target="_blank" rel="noopener noreferrer" className="card-link">
                            <div className="social-icon linkedin">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </div>
                            <h4>LinkedIn</h4>
                            <p>Let's connect professionally</p>
                        </a>
                    </div>

                    {/* Phone Card */}
                    <div
                        className="bento-item phone-card glass-card magnetic"
                        ref={el => cardRefs.current[1] = el}
                        onMouseMove={(e) => handleMagneticEffect(e, 1)}
                        onMouseLeave={() => resetMagnetic(1)}
                    >
                        <a href="tel:+919398660240" className="card-link">
                            <div className="social-icon phone">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                            </div>
                            <h4>Phone</h4>
                            <p>+91 9398660240</p>
                        </a>
                    </div>

                    {/* Availability Card */}
                    <Card3D className="bento-item availability-card glass-card">
                        <div className="availability-content">
                            <div className="status-indicator">
                                <span className="status-dot"></span>
                                <span className="status-text">Available for work</span>
                            </div>
                            <h4>Current Status</h4>
                            <p>Open to full-time opportunities</p>
                            <div className="tech-preferences">
                                <span className="tech-tag">React Native</span>
                                <span className="tech-tag">Next.js</span>
                                <span className="tech-tag">Full Stack</span>
                            </div>
                        </div>
                    </Card3D>

                    {/* Location Card */}
                    <Card3D className="bento-item location-card glass-card">
                        <div className="location-content">
                            <div className="location-icon">📍</div>
                            <h4>Based in</h4>
                            <p>Hyderabad, Telangana</p>
                            <p className="timezone">India (GMT+5:30)</p>
                        </div>
                    </Card3D>

                    {/* Languages Card */}
                    <Card3D className="bento-item languages-card glass-card">
                        <h4 className="card-title">Languages</h4>
                        <div className="languages-list">
                            <div className="language-badge">
                                <span className="lang-name">English</span>
                                <span className="lang-level">Professional</span>
                            </div>
                            <div className="language-badge">
                                <span className="lang-name">Telugu</span>
                                <span className="lang-level">Native</span>
                            </div>
                            <div className="language-badge">
                                <span className="lang-name">Hindi</span>
                                <span className="lang-level">Working</span>
                            </div>
                        </div>
                    </Card3D>
                </div>
            </div>

            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <p>&copy; 2024 Likith Kalyan Gangisetty. Crafted with React & Vite</p>
                        <p className="footer-subtitle">Software Developer | React & React Native Specialist</p>
                        <div className="footer-links">
                            <a href="#hero">Home</a>
                            <span>•</span>
                            <a href="#projects">Work</a>
                            <span>•</span>
                            <a href="#skills">Skills</a>
                            <span>•</span>
                            <a href="#contact">Contact</a>
                        </div>
                    </div>
                </div>
            </footer>
        </section>
    );
};

export default Contact;
