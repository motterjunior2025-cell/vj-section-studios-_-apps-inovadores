import React from 'react';
import { APPS_DATA } from '../constants';
import { MoveRight, Lock } from 'lucide-react';

const FeaturedApps: React.FC = () => {
    const featuredApp = APPS_DATA.find(app => app.id === 1); // Specificamente o ViralMaker Pro

    return (
        <section id="featured" className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Nosso Próximo Lançamento</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">O futuro da criação de conteúdo está chegando.</p>
                </div>
                <div className="max-w-5xl mx-auto">
                   {featuredApp ? (
                        <div className="relative bg-white dark:bg-dark-card rounded-2xl shadow-2xl overflow-hidden border border-transparent dark:border-dark-border grid lg:grid-cols-5 items-center">
                            {featuredApp.status === 'Em Breve' && (
                                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-white p-8 text-center">
                                    <Lock size={64} className="mb-4 text-brand-primary animate-pulse" />
                                    <h3 className="text-4xl font-bold">Lançamento em Breve</h3>
                                    <p className="mt-2 text-lg">Prepare-se para criar vídeos virais como nunca antes.</p>
                                </div>
                            )}
                            <div className={`lg:col-span-2 ${featuredApp.status === 'Em Breve' ? 'filter grayscale' : ''}`}>
                                <img src={featuredApp.imageUrl} alt={featuredApp.title} className="w-full h-full object-cover min-h-[300px] lg:min-h-[450px]" />
                            </div>
                            <div className={`lg:col-span-3 p-8 md:p-12 ${featuredApp.status === 'Em Breve' ? 'filter grayscale' : ''}`}>
                                <span className="text-sm font-semibold text-brand-primary bg-brand-primary/10 py-1 px-3 rounded-full">{featuredApp.category}</span>
                                <h3 className="text-3xl font-bold mt-4 mb-3 text-gray-900 dark:text-white">{featuredApp.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">{featuredApp.longDescription}</p>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {featuredApp.technologies.map(tech => (
                                        <span key={tech} className="text-sm bg-gray-200 dark:bg-dark-bg text-gray-700 dark:text-gray-300 py-1 px-3 rounded-md font-medium">{tech}</span>
                                    ))}
                                </div>
                                <a href="#apps" className="inline-flex items-center justify-center gap-2 bg-brand-primary text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-opacity-90 transition-all transform hover:scale-105">
                                    <span>Ir para Biblioteca de Apps</span>
                                    <MoveRight size={20} />
                                </a>
                            </div>
                        </div>
                    ) : (
                        <p className="text-center text-gray-600 dark:text-gray-400">Nenhum app em destaque no momento.</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default FeaturedApps;