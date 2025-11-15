
import React from 'react';
import { MoveRight } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-dark-bg">
            <div className="absolute inset-0 bg-grid-gray-200/40 dark:bg-grid-gray-700/20 [mask-image:linear-gradient(to_bottom,white_10%,transparent_100%)]"></div>
            <div className="absolute inset-0 z-[-1]">
                <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(79,70,229,0.2),rgba(255,255,255,0))]"></div>
                <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(124,58,237,0.15),rgba(255,255,255,0))]"></div>
            </div>

            <div className="container mx-auto px-6 text-center z-10">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
                    Transformamos Ideias em <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">Apps Inovadores</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8">
                    Somos um estúdio de desenvolvimento de software focado em criar experiências digitais memoráveis. Da concepção ao lançamento, construímos aplicativos que resolvem problemas e impulsionam negócios.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                    <a href="#apps" className="w-full sm:w-auto bg-brand-primary text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-opacity-90 transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
                        <span>Conheça Nossos Apps</span>
                        <MoveRight size={20} />
                    </a>
                    <a href="#contact" className="w-full sm:w-auto bg-gray-200 dark:bg-dark-card text-gray-800 dark:text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-300 dark:hover:bg-opacity-80 transition-all transform hover:scale-105">
                        Fale Conosco
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
