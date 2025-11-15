import React, { useState, useEffect, useCallback } from 'react';
import { Theme, ThemeProviderProps } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import FeaturedApps from './components/FeaturedApps';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Rating from './components/Rating';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GlobalChat from './components/GlobalChat';

const ThemeContext = React.createContext<ThemeProviderProps | undefined>(undefined);

export const useTheme = () => {
    const context = React.useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

const App: React.FC = () => {
    const [theme, setTheme] = useState<Theme>('dark');

    useEffect(() => {
        const root = window.document.documentElement;
        const initialTheme = localStorage.getItem('theme') as Theme || 'dark';
        setTheme(initialTheme);
        root.classList.remove(initialTheme === 'dark' ? 'light' : 'dark');
        root.classList.add(initialTheme);
    }, []);

    const toggleTheme = useCallback(() => {
        const root = window.document.documentElement;
        const newTheme = theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        setTheme(newTheme);
        root.classList.remove(theme);
        root.classList.add(newTheme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div className="bg-white dark:bg-dark-bg text-gray-800 dark:text-gray-200 font-sans antialiased">
                <Header />
                <main>
                    <Hero />
                    <Stats />
                    <FeaturedApps />
                    <About />
                    <Services />
                    <Portfolio />
                    <Testimonials />
                    <Rating />
                    <Contact />
                </main>
                <Footer />
                <GlobalChat />
            </div>
        </ThemeContext.Provider>
    );
};

export default App;