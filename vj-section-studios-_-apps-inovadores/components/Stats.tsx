import React from 'react';
import { Package, Download, Users } from 'lucide-react';

interface StatItemProps {
    icon: React.ElementType;
    value: string;
    label: string;
}

const StatItem: React.FC<StatItemProps> = ({ icon: Icon, value, label }) => (
    <div className="flex flex-col items-center text-center p-4">
        <Icon className="w-10 h-10 mb-3 text-brand-primary" />
        <p className="text-4xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="text-gray-500 dark:text-gray-400">{label}</p>
    </div>
);

const Stats: React.FC = () => {
    const stats = [
        { icon: Package, value: '1+', label: 'Apps Desenvolvidos' },
        { icon: Download, value: '132+', label: 'Downloads Totais' },
        { icon: Users, value: '50+', label: 'Clientes Satisfeitos' },
    ];

    return (
        <section className="py-20 bg-gray-50 dark:bg-dark-bg">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {stats.map((stat, index) => (
                        <StatItem key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;