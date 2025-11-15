
import React from 'react';
import { SERVICES_DATA } from '../constants';
import { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
    const Icon = service.icon;
    return (
        <div className="p-8 bg-white dark:bg-dark-card rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border border-transparent dark:border-dark-border transform hover:-translate-y-1">
            <div className="flex-shrink-0 bg-brand-primary/10 text-brand-primary p-4 rounded-full w-max mb-4">
                <Icon size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{service.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
        </div>
    );
};

const Services: React.FC = () => {
    return (
        <section id="services" className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Nossos Serviços</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Como podemos ajudar a tirar sua ideia do papel.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {SERVICES_DATA.map((service, index) => (
                        <ServiceCard key={index} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
