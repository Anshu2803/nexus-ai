import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';

const GenericInnerPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    // Format the URL path into a readable title string
    const formattedTitle = location.pathname
        .replace('/', '')
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    return (
        <div style={{ minHeight: '80vh', paddingTop: '150px', paddingBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="container" style={{ width: '100%', maxWidth: '900px' }}>
                <div className="glass-panel" style={{ padding: '4rem', borderRadius: 'var(--radius-lg)' }}>
                    <h1 className="section-title text-gradient" style={{ textAlign: 'left', marginBottom: '1rem' }}>
                        {formattedTitle || 'Page Not Found'}
                    </h1>
                    
                    <div style={{ width: '60px', height: '4px', background: 'var(--accent-primary)', marginBottom: '2rem', borderRadius: '2px' }}></div>
                    
                    <p className="section-description" style={{ textAlign: 'left', color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '600px' }}>
                        This documentation or platform section is currently operating in a simulated sandbox environment. 
                        In a full production deployment, the {formattedTitle} module would be authenticated and fully loaded here.
                    </p>
                    
                    <button onClick={() => navigate(-1)} className="btn btn-primary" style={{ marginRight: '1rem' }}>Go Back</button>
                    <Link to="/" className="btn btn-secondary">Return Home</Link>
                </div>
            </div>
        </div>
    );
};

export default GenericInnerPage;
