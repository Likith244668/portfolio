import { useState } from 'react';
import './AIAgent.css';

const AIAgent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: 'ai', text: "Hi! I'm Likith's AI assistant. How can I help you today?" }
    ]);
    const [isTyping, setIsTyping] = useState(false);

    const quickActions = [
        { icon: '📊', label: 'View Projects', scrollTo: 'projects' },
        { icon: '🛠️', label: 'See Skills', scrollTo: 'skills' },
        { icon: '📧', label: 'Contact Me', scrollTo: 'contact' },
        { icon: '👤', label: 'About Likith', scrollTo: 'about' }
    ];

    const responses = {
        projects: "Likith has worked on exciting projects including CropWings (agricultural drone platform), Open-Market.ag (stock exchange), GoFytt (fitness platform), and enterprise BI systems!",
        skills: "Likith specializes in React Native, Next.js, Spring Boot, GraphQL, and modern full-stack development. He's proficient in both frontend and backend technologies!",
        contact: "You can reach Likith at gangisettylikithkalyan@gmail.com or connect on LinkedIn. He's actively seeking new opportunities!",
        about: "Likith is a dedicated React & React Native developer currently building CropWings. He has 2+ years of experience and a BTech in Computer Science from Audisankara Institute of Technology."
    };

    const handleQuickAction = (action) => {
        const userMessage = { type: 'user', text: action.label };
        setMessages(prev => [...prev, userMessage]);

        setIsTyping(true);
        setTimeout(() => {
            const aiResponse = { type: 'ai', text: responses[action.scrollTo] };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);

            setTimeout(() => {
                document.getElementById(action.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }, 1000);
    };

    return (
        <div className="ai-agent">
            <button
                className={`ai-toggle ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle AI Assistant"
            >
                <div className="ai-avatar">
                    <span>AI</span>
                </div>
                <div className="pulse-ring"></div>
            </button>

            {isOpen && (
                <div className="ai-chat-window">
                    {/* Compact Header */}
                    <div className="ai-chat-header">
                        <div className="ai-header-info">
                            <div className="ai-avatar-small">
                                <span>AI</span>
                            </div>
                            <div className="header-text">
                                <h4>Portfolio Assistant</h4>
                                <p className="status"><span className="status-dot"></span>Online</p>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="close-btn" aria-label="Close">
                            ✕
                        </button>
                    </div>

                    {/* Compact Messages */}
                    <div className="ai-chat-messages">
                        {messages.map((msg, index) => (
                            <div key={index} className={`message ${msg.type}`}>
                                {msg.type === 'ai' && <div className="avatar-mini">AI</div>}
                                <div className="message-bubble">{msg.text}</div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message ai">
                                <div className="avatar-mini">AI</div>
                                <div className="message-bubble typing">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Compact Quick Actions */}
                    <div className="ai-quick-actions">
                        {quickActions.map((action, index) => (
                            <button
                                key={index}
                                className="quick-action-btn"
                                onClick={() => handleQuickAction(action)}
                            >
                                <span className="action-icon">{action.icon}</span>
                                <span className="action-label">{action.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIAgent;
