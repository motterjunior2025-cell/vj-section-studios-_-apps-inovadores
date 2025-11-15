
import React from 'react';
import { Code, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
    const socialLinks = [
        { icon: Twitter, href: '#' },
        { icon: Github, href: '#' },
        { icon: Linkedin, href: '#' },
    ];
    
    const footerLinks = [
        { name: 'Sobre', href: '#about' },
        { name: 'Serviços', href: '#services' },
        { name: 'Apps', href: '#apps' },
        { name: 'Contato', href: '#contact' },
    ];

    return (
        <footer className="bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border">
            <div className="container mx-auto px-6 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                    <div className="flex items-center space-x-2">
                        <Code className="w-8 h-8 text-brand-primary" />
                        <span className="text-xl font-bold text-gray-900 dark:text-white">VJ SECTION</span>
                    </div>
                    <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
                        {footerLinks.map(link => (
                            <a key={link.name} href={link.href} className="text-gray-600 dark:text-gray-300 hover:text-brand-primary transition-colors">
                                {link.name}
                            </a>
                        ))}
                    </nav>
                     <div className="flex items-center space-x-4">
                        {socialLinks.map((link, index) => (
                            <a key={index} href={link.href} className="text-gray-500 dark:text-gray-400 hover:text-brand-primary transition-colors">
                                <link.icon size={24} />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="mt-8 text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-dark-border pt-6">
                    &copy; {new Date().getFullYear()} VJ SECTION STUDIOS. Todos os Direitos Reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
