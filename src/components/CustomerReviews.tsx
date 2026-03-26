import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import useScrollAnimation from '@/hooks/useScrollAnimation';

const StarRating = ({ rating, size = 14 }: { rating: number; size?: number }) => {
  const fullStars = Math.floor(rating);
  const partialFill = rating - fullStars;
  const emptyStars = 5 - Math.ceil(rating);
  return (
    <div className="flex gap-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="fill-amber-400 text-amber-400" style={{ width: size, height: size }} />
      ))}
      {partialFill > 0 && (
        <div className="relative" style={{ width: size, height: size }}>
          <Star className="absolute text-amber-400" style={{ width: size, height: size }} />
          <div className="absolute overflow-hidden" style={{ width: `${partialFill * 100}%`, height: size }}>
            <Star className="fill-amber-400 text-amber-400" style={{ width: size, height: size }} />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="text-amber-400/40" style={{ width: size, height: size }} />
      ))}
    </div>
  );
};

const reviews = [
  { name: "Sneha Patel", service: "Policy Purchase", rating: 5, comment: "Found my perfect health insurance through my PadosiAgent. They were professional and explained everything clearly.", image: "https://randomuser.me/api/portraits/women/32.jpg" },
  { name: "Rahul Verma", service: "Claim Assistance", rating: 4.5, comment: "My claim was rejected initially, but my PadosiAgent helped me get it approved. Highly recommended!", image: "https://randomuser.me/api/portraits/men/45.jpg" },
  { name: "Anjali Desai", service: "Policy Review", rating: 4, comment: "Got my policy reviewed and discovered I was overpaying. Saved ₹15,000 annually. Thank you!", image: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "Vikram Singh", service: "Policy Purchase", rating: 5, comment: "Bought term insurance for my family. My PadosiAgent was patient and helped me understand all the terms.", image: "https://randomuser.me/api/portraits/men/22.jpg" },
  { name: "Priya Iyer", service: "Claim Assistance", rating: 4.5, comment: "My medical claim process was smooth thanks to my PadosiAgent. They handled all the documentation.", image: "https://randomuser.me/api/portraits/women/54.jpg" },
  { name: "Amit Kapoor", service: "Policy Review", rating: 4, comment: "Professional service. My PadosiAgent reviewed all my policies and suggested better coverage options.", image: "https://randomuser.me/api/portraits/men/67.jpg" },
  { name: "Neha Gupta", service: "Policy Purchase", rating: 4.5, comment: "First time buying insurance and my PadosiAgent made it so easy. No spam calls, just genuine help!", image: "https://randomuser.me/api/portraits/women/28.jpg" },
];

const ReviewCard = ({ review, index, isVisible }: { review: typeof reviews[0]; index: number; isVisible: boolean }) => (
  <Card className={`border-border/40 bg-card hover:shadow-md transition-all duration-500 rounded-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: `${index * 80}ms` }}>
    <CardContent className="p-5 sm:p-6">
      <div className="flex items-start gap-3 mb-4">
        <img src={review.image} alt={review.name} className="w-11 h-11 rounded-full object-cover border-2 border-border shadow-sm flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-bold text-foreground truncate">{review.name}</h4>
          <p className="text-xs text-muted-foreground">{review.service}</p>
        </div>
        <Quote className="h-5 w-5 text-primary/20 flex-shrink-0 mt-0.5" />
      </div>
      <div className="mb-3">
        <StarRating rating={review.rating} size={13} />
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">"{review.comment}"</p>
    </CardContent>
  </Card>
);

const CustomerReviews = () => {
  const row1 = reviews.slice(0, 4);
  const row2 = reviews.slice(3, 7);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className={`py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary mb-3">Testimonials</p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-foreground tracking-tight">What Users Say About Their PadosiAgent</h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">Real experiences from users who found their PadosiAgent</p>
        </div>
        
        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {reviews.map((review, index) => (
            <ReviewCard key={index} review={review} index={index} isVisible={isVisible} />
          ))}
        </div>
        
        {/* Mobile Infinite Scroll */}
        <div className="md:hidden space-y-3">
          <div className="relative">
            <div className="flex animate-infinite-scroll gap-3 items-stretch">
              {[...row1, ...row1].map((review, index) => (
                <Card key={index} className="w-[260px] sm:w-[280px] flex-shrink-0 border-border/40 rounded-2xl">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-start gap-2.5 mb-3">
                      <img src={review.image} alt={review.name} className="w-9 h-9 rounded-full object-cover border-2 border-border shadow-sm" />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-foreground truncate">{review.name}</h4>
                        <p className="text-[10px] text-muted-foreground">{review.service}</p>
                      </div>
                    </div>
                    <div className="mb-2">
                      <StarRating rating={review.rating} size={11} />
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">"{review.comment}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="flex animate-infinite-scroll-reverse gap-3 items-stretch">
              {[...row2, ...row2].map((review, index) => (
                <Card key={index} className="w-[260px] sm:w-[280px] flex-shrink-0 border-border/40 rounded-2xl">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-start gap-2.5 mb-3">
                      <img src={review.image} alt={review.name} className="w-9 h-9 rounded-full object-cover border-2 border-border shadow-sm" />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-foreground truncate">{review.name}</h4>
                        <p className="text-[10px] text-muted-foreground">{review.service}</p>
                      </div>
                    </div>
                    <div className="mb-2">
                      <StarRating rating={review.rating} size={11} />
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">"{review.comment}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
