import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Open-Market.ag - Agricultural Stock Exchange Platform',
            company: 'CropWings',
            duration: 'May 2025 - Present',
            description: 'Open Market.ag is a user-friendly agriculture stock exchange platform focused on trading pulses. Designed to empower farmers, traders, and buyers, it provides a seamless interface to buy and sell pulses directly. Our mission is to make pulse trading transparent, efficient, and accessible to everyone in the agricultural community.',
            tech: ['React Native', 'React.js', 'Spring Boot', 'MySQL Cluster', 'Azure SQL'],
            role: 'Software Developer',
            achievements: [
                'Developed core features of Open Market.ag, a digital agriculture stock exchange platform for pulses trading',
                'Built and maintained a user-friendly interface to enable seamless buying and selling of pulses for farmers and traders',
                'Collaborated with the product team to integrate real-time pricing, trade management, and secure transaction flows',
                'Ensured performance optimization, scalability, and responsive design across devices',
                'Contributed to improving market access and transparency for the agricultural community through technology'
            ]
        },
        {
            title: 'CropWings - Agricultural Drone Platform',
            company: 'CropWings',
            duration: 'December 2024 - Present',
            description: 'Leading mobile application designed to revolutionize agricultural practices using drone technology for efficient crop spraying. The app streamlines pesticide and fertilizer distribution, making farming easier, safer, and more productive. Features real-time tracking, automated notifications, and optimized operations for improved crop health and yield.',
            tech: ['Expo React Native', 'React Native Paper', 'Apollo Client', 'GraphQL', 'Figma', 'UI/UX Design'],
            role: 'Software Developer',
            achievements: [
                'Developed user-friendly interface for farmers to schedule and monitor drone spraying',
                'Implemented real-time tracking of drone operations',
                'Built automated notification system for spraying task updates',
                'Optimized app for efficiency and safety in agricultural operations'
            ]
        },
        {
            title: 'GoFytt - Fitness Platform Website',
            company: 'Personal Project / Freelance',
            duration: '2025 - Present',
            description: 'Built a responsive fitness platform using React, Next.js, and React Native, with a complete UI/UX flow for GoFytt and The 1% Fit Club. Designed the structure for Vision, Triangle Model, GoFytt Path, 1% Fit Club, Voice of 1%ers, Reviews, Ambassadors, Academy, Team, Events, Media, and App Coming Soon sections.',
            tech: ['React', 'Next.js', 'React Native', 'CSS', 'JavaScript', 'Vercel'],
            role: 'Full Stack Developer',
            achievements: [
                'Created full website layout and navigation with intuitive user flow',
                'Improved UI spacing, alignment, and content flow for better user experience',
                'Designed reusable components for images, videos, and testimonials',
                'Removed unnecessary templates and refined the final structure',
                'Made the website fully responsive and ready for content updates',
                'Deployed using Vercel for optimal performance and reliability'
            ]
        },
        {
            title: 'BI Reporting & Workflow Support System',
            company: 'Behind Force Tech Solution Private Limited',
            duration: 'April 2024 - December 2024 (9 months)',
            description: 'Contributed to development and maintenance of Jaspersoft-based reporting system powered by MySQL database. Managed helpdesk operations and resolved user issues related to reporting, data inconsistencies, and access rights. Supported frontend modifications and PMS workflow configurations.',
            tech: ['Jaspersoft', 'MySQL', 'Freshdesk', 'PMS', 'HTML/CSS'],
            role: 'Trainee - Software Engineer',
            achievements: [
                'Developed and maintained Jaspersoft reports for various business units',
                'Performed MySQL query writing, optimization, and troubleshooting',
                'Handled ticket resolution through IT helpdesk platforms',
                'Managed workflow processes in PMS',
                'Improved usability and performance of reporting tools'
            ]
        },
        {
            title: 'Web Development Projects',
            company: 'APSSDC (Andhra Pradesh State Skill Development Corporation)',
            duration: 'August 2022 - September 2022 (2 months)',
            description: 'Completed intensive web development training program focused on modern web technologies and best practices. Built multiple web applications and learned industry-standard development workflows.',
            tech: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
            role: 'Web Developer',
            achievements: [
                'Completed comprehensive web development certification',
                'Built responsive web applications',
                'Learned modern development practices and workflows'
            ]
        }
    ];

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <h2 className="section-title">Professional Experience</h2>

                <div className="projects-timeline">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="project-card glass-card animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <div className="project-header">
                                <div>
                                    <h3 className="project-title">{project.title}</h3>
                                    <div className="project-meta">
                                        <span className="company">{project.company}</span>
                                        <span className="separator">•</span>
                                        <span className="role">{project.role}</span>
                                    </div>
                                    <div className="duration">{project.duration}</div>
                                </div>
                            </div>

                            <div className="project-content">
                                <p className="project-description">{project.description}</p>

                                <div className="achievements">
                                    <h4>Key Contributions:</h4>
                                    <ul>
                                        {project.achievements.map((achievement, achIndex) => (
                                            <li key={achIndex}>{achievement}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="project-tech">
                                    <span className="tech-label">Technologies:</span>
                                    {project.tech.map((tech, techIndex) => (
                                        <span key={techIndex} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="education-section">
                    <h3 className="education-title">Education</h3>
                    <div className="education-grid">
                        <div className="education-card glass-card">
                            <h4>Bachelor of Technology - BTech</h4>
                            <p className="institution">Audisankara Institute of Technology, Gudur</p>
                            <p className="field">Computer Science and Engineering</p>
                            <p className="period">June 2019 - May 2023</p>
                        </div>
                        <div className="education-card glass-card">
                            <h4>Intermediate (MPC)</h4>
                            <p className="institution">DKM Jr College</p>
                            <p className="period">June 2017 - March 2019</p>
                        </div>
                        <div className="education-card glass-card">
                            <h4>SSC, 10th</h4>
                            <p className="institution">Govt. Boys High School</p>
                            <p className="period">June 2016 - March 2017</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
