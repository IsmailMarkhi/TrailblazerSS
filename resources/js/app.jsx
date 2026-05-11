import '../css/app.css';
import './bootstrap';
import PushPopupProvider from './Components/Ads/PushPopupProvider';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

const appName = import.meta.env.VITE_APP_NAME || 'Trailblazer Sports Shoes';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),

    resolve: async (name) => {
        const pages = import.meta.glob('./Pages/**/*.jsx');
        const importPage = pages[`./Pages/${name}.jsx`];

        if (!importPage) {
            throw new Error(`Page not found: ./Pages/${name}.jsx`);
        }

        const page = await importPage();
        return page.default;
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },

    progress: {
        color: '#ffffff',
    },
});
