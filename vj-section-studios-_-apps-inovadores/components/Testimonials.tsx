
import React, { useState, useEffect, useCallback } from 'react';
import { TESTIMONIALS } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, []);
    
    const prevSlide = () => {
        setCurrentIndex(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    };

    useEffect(() => {
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [nextSlide]);
    
    const currentTestimonial = TESTIMONIALS[currentIndex];

    return (
        <section id="testimonials" className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">O Que Nossos Clientes Dizem</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Feedback real de quem confia no nosso trabalho.</p>
                </div>
                <div className="relative max-w-3xl mx-auto bg-gray-100 dark:bg-dark-card p-8 md:p-12 rounded-xl shadow-lg border border-transparent dark:border-dark-border">
                    <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/50 dark:bg-dark-bg/50 hover:bg-white dark:hover:bg-dark-bg transition">
                        <ChevronLeft />
                    </button>
                    <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/50 dark:bg-dark-bg/50 hover:bg-white dark:hover:bg-dark-bg transition">
                        <ChevronRight />
                    </button>
                    <div className="text-center">
                        <img src={currentTestimonial.imageUrl} alt={currentTestimonial.author} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-brand-primary/50"/>
                        <p className="text-lg md:text-xl italic text-gray-700 dark:text-gray-300 mb-6">"{currentTestimonial.quote}"</p>
                        <h4 className="font-bold text-gray-900 dark:text-white text-lg">{currentTestimonial.author}</h4>
                        <p className="text-gray-500 dark:text-gray-400">{currentTestimonial.company}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
