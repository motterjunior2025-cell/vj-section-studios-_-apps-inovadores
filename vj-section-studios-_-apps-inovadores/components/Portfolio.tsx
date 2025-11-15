
import React, { useState } from 'react';
import { APPS_DATA } from '../constants';
import { AppInfo } from '../types';
import { X, Globe, Download, Lock } from 'lucide-react';

const AppModal: React.FC<{ app: AppInfo; onClose: () => void }> = ({ app, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4" onClick={onClose}>
            <div className="bg-white dark:bg-dark-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="p-4 sm:p-8">
                    <div className="flex justify-between items-start">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{app.title}</h2>
                        <button onClick={onClose} className="p-2 -mt-2 -mr-2 rounded-full hover:bg-gray-200 dark:hover:bg-dark-bg">
                            <X />
                        </button>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        <div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">{app.longDescription}</p>
                            <h4 className="font-bold mb-2 text-gray-800 dark:text-gray-200">Tecnologias Utilizadas:</h4>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {app.technologies.map(tech => (
                                    <span key={tech} className="text-sm bg-gray-200 dark:bg-dark-bg text-gray-700 dark:text-gray-300 py-1 px-3 rounded-full">{tech}</span>
                                ))}
                            </div>
                            <h4 className="font-bold mb-3 text-gray-800 dark:text-gray-200">Informações:</h4>
                            <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                                <div>
                                    <p className="font-bold text-xl text-brand-primary">{app.stats.version}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Versão</p>
                                </div>
                                <div>
                                    <p className="font-bold text-xl text-brand-primary">{app.stats.rating} ★</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Avaliação</p>
                                </div>
                                <div>
                                    <p className="font-bold text-xl text-brand-primary">{app.stats.downloads}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Downloads</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-4 mt-4">
                                {app.webUrl && <a href={app.webUrl} target="_blank" rel="noopener noreferrer" className="bg-brand-primary text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-opacity-90 w-full font-bold text-lg"><Download size={20} /> Baixar App</a>}
                            </div>
                        </div>
                        <div>
                           <div className="space-y-4">
                             {app.screenshots.map((src, index) => (
                                <img key={index} src={src} alt={`${app.title} screenshot ${index + 1}`} className="w-full rounded-lg shadow-md" />
                             ))}
                           </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


const Portfolio: React.FC = () => {
    const [selectedApp, setSelectedApp] = useState<AppInfo | null>(null);

    const handleAppClick = (app: AppInfo) => {
        if (app.status !== 'Em Breve') {
            setSelectedApp(app);
        }
    };

    return (
        <section id="apps" className="py-20 bg-gray-50 dark:bg-dark-bg">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Nossos Apps</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Explore os projetos que desenvolvemos com paixão e tecnologia.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {APPS_DATA.map(app => (
                        <div 
                            key={app.id} 
                            onClick={() => handleAppClick(app)} 
                            className={`group bg-white dark:bg-dark-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-transparent dark:border-dark-border ${app.status === 'Em Breve' ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                           <div className="relative">
                             <img src={app.imageUrl} alt={app.title} className={`w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105 ${app.status === 'Em Breve' ? 'filter grayscale blur-sm' : ''}`} />
                             <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {app.status === 'Em Breve' ? (
                                    <div className="text-white text-center">
                                        <Lock size={32}/>
                                        <span className="font-bold text-lg block mt-2">Em Breve</span>
                                    </div>
                                ) : (
                                    <span className="text-white font-bold text-lg">Ver Detalhes</span>
                                )}
                             </div>
                           </div>
                            <div className="p-6">
                                <span className="text-sm font-semibold text-brand-primary bg-brand-primary/10 py-1 px-3 rounded-full">{app.category}</span>
                                <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900 dark:text-white">{app.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{app.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {selectedApp && <AppModal app={selectedApp} onClose={() => setSelectedApp(null)} />}
        </section>
    );
};

export default Portfolio;
