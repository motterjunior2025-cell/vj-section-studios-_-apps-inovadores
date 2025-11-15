
import React from 'react';
import { TEAM_MEMBERS } from '../constants';
import { Code, Zap, Users } from 'lucide-react';

const About: React.FC = () => {
    const values = [
        { icon: Zap, title: 'Inovação Constante', description: 'Buscamos as tecnologias mais recentes para criar soluções eficientes e modernas.' },
        { icon: Code, title: 'Código de Qualidade', description: 'Escrevemos código limpo, escalável e bem documentado como base de todo projeto.' },
        { icon: Users, title: 'Parceria com Clientes', description: 'Trabalhamos em colaboração com nossos clientes para garantir o sucesso do produto.' },
    ];
    
    return (
        <section id="about" className="py-20 bg-gray-50 dark:bg-dark-bg">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Sobre a VJ Section Studios</h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                            Nascemos da paixão por tecnologia e pela arte de resolver problemas complexos com software. A VJ Section Studios é um estúdio de desenvolvimento dedicado a construir aplicativos web e mobile que não apenas funcionam, mas também encantam os usuários. Nossa missão é ser o parceiro tecnológico que transforma a visão dos nossos clientes em realidade.
                        </p>
                        <div className="space-y-6">
                            {values.map(value => (
                                <div key={value.title} className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 bg-brand-primary/10 text-brand-primary p-3 rounded-full">
                                        <value.icon size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{value.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">Nossa Equipe Principal</h3>
                        <div className="flex justify-center flex-wrap gap-8">
                            {TEAM_MEMBERS.map(member => (
                                <div key={member.name} className="text-center">
                                    <img src={member.imageUrl} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg border-4 border-white dark:border-dark-card" />
                                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{member.name}</h4>
                                    <p className="text-brand-primary">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
