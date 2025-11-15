import React, { useState } from 'react';
import { Star } from 'lucide-react';

const Rating: React.FC = () => {
    const [averageRating, setAverageRating] = useState(4.8);
    const [ratingCount, setRatingCount] = useState(25);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleRatingSubmit = (rating: number) => {
        if (submitted) return;

        const newAverage = (averageRating * ratingCount + rating) / (ratingCount + 1);
        setAverageRating(parseFloat(newAverage.toFixed(1)));
        setRatingCount(ratingCount + 1);
        setSubmitted(true);
    };

    const renderStars = (ratingValue: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Star
                    key={i}
                    size={28}
                    className={`transition-colors ${i <= ratingValue ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                    fill={i <= ratingValue ? 'currentColor' : 'none'}
                />
            );
        }
        return stars;
    };

    return (
        <section id="rating" className="py-20 bg-gray-50 dark:bg-dark-bg">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Avalie Nossa Parceria</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">Seu feedback é fundamental para continuarmos inovando.</p>
                
                <div className="max-w-md mx-auto bg-white dark:bg-dark-card p-8 rounded-xl shadow-lg border border-transparent dark:border-dark-border">
                    <div className="mb-4">
                        <div className="flex justify-center items-center gap-2 mb-2">
                            {renderStars(averageRating)}
                        </div>
                        <p className="font-bold text-2xl text-gray-800 dark:text-white">{averageRating} de 5 estrelas</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">(baseado em {ratingCount} avaliações)</p>
                    </div>

                    <div className="mt-6 border-t border-gray-200 dark:border-dark-border pt-6">
                        {submitted ? (
                            <p className="text-lg font-semibold text-green-500">Obrigado pelo seu feedback!</p>
                        ) : (
                            <>
                                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">Deixe sua avaliação:</h3>
                                <div className="flex justify-center cursor-pointer" onMouseLeave={() => setHoverRating(0)}>
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={36}
                                            className={`transition-colors ${star <= hoverRating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500'}`}
                                            fill={star <= hoverRating ? 'currentColor' : 'none'}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onClick={() => handleRatingSubmit(star)}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Rating;
