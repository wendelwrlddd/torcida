import { useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { testimonials, overallRating } from '../data/testimonials';

const SocialProof = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
      />
    ));
  };

  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Por que comprar conosco?
          </h2>
          
          {/* Overall Rating */}
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="flex gap-1">
              {renderStars(5)}
            </div>
            <span className="text-3xl font-bold text-gray-900">
              {overallRating.average}
            </span>
          </div>
          <p className="text-gray-600">
            Baseado em {overallRating.total.toLocaleString('pt-BR')} avaliações
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white shadow-lg hover:shadow-xl text-gray-800 p-3 rounded-full transition-all hidden md:block"
            aria-label="Rolar para esquerda"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white shadow-lg hover:shadow-xl text-gray-800 p-3 rounded-full transition-all hidden md:block"
            aria-label="Rolar para direita"
          >
            <ChevronRight size={24} />
          </button>

          {/* Testimonials Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="min-w-[320px] sm:min-w-[380px] card p-6"
              >
                {/* User Info */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-gray-900">
                        {testimonial.name}
                      </h4>
                      {testimonial.verified && (
                        <CheckCircle size={16} className="text-primary-600" />
                      )}
                    </div>
                    <div className="flex gap-1 mt-1">
                      {renderStars(testimonial.rating)}
                    </div>
                  </div>
                </div>

                {/* Comment */}
                <p className="text-gray-700 mb-3 leading-relaxed">
                  "{testimonial.comment}"
                </p>

                {/* Date */}
                <p className="text-sm text-gray-500">
                  {new Date(testimonial.date).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
