import useScrollAnimation from '../hooks/useScrollAnimation';
import './About.css';

const About = () => {
    const [aboutRef, isVisible] = useScrollAnimation(0.2);

    return (
        <section id="about" className="section about" ref={aboutRef}>
            <div className="container">
                <h2 className={`section-title ${isVisible ? 'animate-fade-in-up' : ''}`}>About Me</h2>

                <div className="about-content">
                    <div className={`about-text glass-card ${isVisible ? 'animate-slide-in-left' : ''}`}>
                        <h3>Hello! I'm Likith Kalyan Gangisetty</h3>
                        <p>
                            I'm a dedicated and goal-oriented React & React Native Developer currently
                            working on <strong>CropWings</strong> - an innovative mobile application designed to
                            revolutionize agricultural practices using drone technology for efficient crop spraying.
                        </p>
                        <p>
                            I specialize in building scalable mobile applications with modern technologies
                            including React Native with Expo, React Native Paper, Apollo Client for GraphQL integration,
                            and creating intuitive UI/UX designs. My experience spans both frontend and backend
                            integration, enabling me to deliver complete, data-driven solutions.
                        </p>
                        <p>
                            I hold a Bachelor's degree in Computer Science and Engineering from Audisankara
                            Institute of Technology, Gudur. My professional journey includes developing
                            business intelligence reporting systems, managing helpdesk operations, and
                            building mobile applications that make a real-world impact.
                        </p>

                        <div className="highlights">
                            <div className={`highlight-item ${isVisible ? 'animate-scale-in' : ''}`} style={{ animationDelay: '0.2s' }}>
                                <h4>2+</h4>
                                <p>Years Experience</p>
                            </div>
                            <div className={`highlight-item ${isVisible ? 'animate-scale-in' : ''}`} style={{ animationDelay: '0.4s' }}>
                                <h4>10+</h4>
                                <p>Projects Completed</p>
                            </div>
                            <div className={`highlight-item ${isVisible ? 'animate-scale-in' : ''}`} style={{ animationDelay: '0.6s' }}>
                                <h4>100%</h4>
                                <p>Dedication</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

