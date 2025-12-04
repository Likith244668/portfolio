import useScrollAnimation from '../hooks/useScrollAnimation';
import './Skills.css';

const Skills = () => {
    const [skillsRef, isVisible] = useScrollAnimation(0.2);

    const skills = [
        'React Native', 'Next.js', 'React', 'Spring Boot', 'GraphQL',
        'Apollo Client', 'Azure SQL', 'MySQL', 'Tailwind CSS',
        'React Native Paper', 'Node.js', 'Git', 'REST APIs',
        'Figma', 'Cloud Firestore', 'MySQL Cluster', '.NET Core', 'Jaspersoft'
    ];

    return (
        <section id="skills" className="section skills-modern" ref={skillsRef}>
            <div className="container">
                <div className="skills-content">
                    <div className={`skills-text-section ${isVisible ? 'animate-slide-in-left' : ''}`}>
                        <div className="skills-badge">
                            <span className="badge-icon">⚡</span>
                            <span className="badge-text">Tech Stack</span>
                        </div>
                        <h2 className="skills-modern-title">
                            I build with
                        </h2>
                        <p className="skills-modern-subtitle">
                            Modern technologies that power exceptional digital experiences
                        </p>

                        <div className="skills-stats">
                            <div className="stat-box">
                                <div className="stat-number">{skills.length}+</div>
                                <div className="stat-label">Technologies</div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-box">
                                <div className="stat-number">2+</div>
                                <div className="stat-label">Years Exp</div>
                            </div>
                        </div>
                    </div>

                    <div className={`skills-cloud-wrapper ${isVisible ? 'animate-slide-in-right' : ''}`}>
                        <div className="skills-cloud">
                            {skills.map((skill, index) => (
                                <div
                                    key={skill}
                                    className={`skill-tag ${isVisible ? 'animate-bounce-in' : ''}`}
                                    style={{
                                        animationDelay: `${index * 0.05 + 0.3}s`,
                                        fontSize: `${0.85 + Math.random() * 0.3}rem`
                                    }}
                                >
                                    {skill}
                                    <div className="tag-shine"></div>
                                </div>
                            ))}
                        </div>
                        <div className="cloud-decoration">
                            <div className="decoration-circle circle-1"></div>
                            <div className="decoration-circle circle-2"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;

