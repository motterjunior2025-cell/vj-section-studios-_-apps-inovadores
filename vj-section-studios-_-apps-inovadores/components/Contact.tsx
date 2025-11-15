import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="py-20 bg-gray-50 dark:bg-dark-bg">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Vamos Construir Juntos</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Tem uma ideia ou um desafio? Adoraríamos ouvir sobre isso.</p>
                </div>
                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="bg-white dark:bg-dark-card p-8 rounded-xl shadow-lg border border-transparent dark:border-dark-border">
                        <form className="space-y-6">
                             <div className="grid sm:grid-cols-2 gap-6">
                                <input type="text" placeholder="Nome Completo*" className="w-full p-3 bg-gray-100 dark:bg-dark-bg rounded-lg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-brand-primary focus:outline-none" />
                                <input type="email" placeholder="Seu Melhor Email*" className="w-full p-3 bg-gray-100 dark:bg-dark-bg rounded-lg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-brand-primary focus:outline-none" />
                            </div>
                            <select className="w-full p-3 bg-gray-100 dark:bg-dark-bg rounded-lg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-brand-primary focus:outline-none text-gray-500">
                                <option>Qual serviço te interessa?</option>
                                <option>Desenvolvimento de App (iOS/Android)</option>
                                <option>Desenvolvimento Web</option>
                                <option>UI/UX Design</option>
                                <option>Consultoria</option>
                                <option>Outros</option>
                            </select>
                            <textarea placeholder="Conte-nos sobre seu projeto...*" rows={5} className="w-full p-3 bg-gray-100 dark:bg-dark-bg rounded-lg border border-gray-200 dark:border-dark-border focus:ring-2 focus:ring-brand-primary focus:outline-none"></textarea>
                            <button type="submit" className="w-full bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all transform hover:scale-105">
                                Enviar Mensagem
                            </button>
                        </form>
                    </div>
                    <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 bg-brand-primary/10 text-brand-primary p-4 rounded-full">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Envie um Email</h3>
                                <p className="text-gray-600 dark:text-gray-400">Nossa equipe responderá em até 24 horas.</p>
                                <a href="mailto:contato@vjsectionstudios.com" className="text-brand-primary hover:underline">contato@vjsectionstudios.com</a>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0 bg-brand-primary/10 text-brand-primary p-4 rounded-full">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Canal Exclusivo</h3>
                                <p className="text-gray-600 dark:text-gray-400">Em breve, um canal direto para acelerar seus projetos.</p>
                                <p className="text-brand-primary">Aguarde novidades!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;