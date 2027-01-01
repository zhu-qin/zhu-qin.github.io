import React from 'react';
import Views from './Views.jsx';



function Links() {
    const [activeHash, setActiveHash] = React.useState(
        window.location.hash || `#Portfolio/${Object.keys(Views)[0]}`
    );

    React.useEffect(() => {
        const handleHashChange = () => {
            setActiveHash(window.location.hash);
        };
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const links = Object.keys(Views).map((view) => {
        const href = `#Portfolio/${view}`;
        const isActive = activeHash === href;
        const label = view.replace(/([a-z])([A-Z])/g, '$1 $2');

        return (
            <a
                className={isActive ? 'links active' : 'links'}
                href={href}
                key={view}
            >
                {label}
            </a>
        );
    });

    return (
        <div className="links-wrapper">
            {links}
        </div>
    );
}

export default Links;