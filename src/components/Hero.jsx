import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-bg">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="container hero-content">
                <div className="hero-text animate-fade-in-up">
                    <h1 className="hero-title">
                        Hi, I'm <span className="gradient-text">Likith Kalyan Gangisetty</span>
                    </h1>
                    <h2 className="hero-subtitle">React & React Native Developer | Building CropWings</h2>
                    <p className="hero-description">
                        A dedicated and goal-oriented developer with professional experience in building
                        scalable mobile applications, handling frontend/backend integration, and supporting
                        data-driven solutions. Passionate about learning and growing through impactful
                        real-world development work.
                    </p>

                    <div className="hero-buttons">
                        <button className="btn btn-primary" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
                            View My Work
                        </button>
                        <button className="btn btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                            Get In Touch
                        </button>
                    </div>
                </div>

                <div className="hero-visual animate-float">
                    <div className="code-block">
                        <div className="code-line">
                            <span className="code-keyword">const</span>{' '}
                            <span className="code-variable">developer</span> = {'{'}
                        </div>
                        <div className="code-line code-indent">
                            <span className="code-property">name:</span>{' '}
                            <span className="code-string">'Likith Kalyan'</span>,
                        </div>
                        <div className="code-line code-indent">
                            <span className="code-property">role:</span>{' '}
                            <span className="code-string">'Software Developer'</span>,
                        </div>
                        <div className="code-line code-indent">
                            <span className="code-property">skills:</span> [
                            <span className="code-string">'React Native'</span>,{' '}
                            <span className="code-string">'Next.js'</span>
                            ],
                        </div>
                        <div className="code-line code-indent">
                            <span className="code-property">currentProject:</span>{' '}
                            <span className="code-string">'CropWings'</span>
                        </div>
                        <div className="code-line">{'};'}</div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
                <p>Scroll Down</p>
            </div>
        </section>
    );
};

export default Hero;
