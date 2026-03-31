"use client";

import * as React from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, ChevronLeft, ChevronRight, User, Building2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "M. Dupont",
    role: "Directeur d'école primaire",
    content: "Nous faisons appel à Generale Voyage depuis 5 ans pour tous nos voyages scolaires. Ponctualité, sécurité et gentillesse des conducteurs : nous ne changeons pas !",
    rating: 5,
    date: "Mars 2024",
    avatar: "/agent-agence.jpg",
    icon: Building2,
  },
  {
    name: "Mme Martin",
    role: "Responsable RH, Entreprise régionale",
    content: "Un service impeccable pour notre séminaire annuel. Les bus étaient confortables, avec wifi à bord, ce qui a permis à nos équipes de travailler pendant le trajet.",
    rating: 5,
    date: "Février 2024",
    avatar: "/interieure-bus.jpg",
    icon: User,
  },
  {
    name: "M. Bernard",
    role: "Président, Club du 3ème âge",
    content: "Des voyages organisés avec soin et professionnalisme. Nos adhérents sont toujours ravis du confort des bus et de la gentillesse des chauffeurs.",
    rating: 5,
    date: "Janvier 2024",
    avatar: "/agent-agence.jpg",
    icon: User,
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(true);

  React.useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="py-16 md:py-24 bg-linear-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ils nous font confiance</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez ce que nos clients pensent de Generale Voyage
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Decorative Quote Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
            <Quote className="h-48 w-48 text-primary" />
          </div>

          {/* Main Testimonial Card */}
          <div className="relative">
            <Card className="overflow-hidden border-none shadow-2xl bg-linear-to-br from-background to-muted/30">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col items-center text-center gap-6">
                  {/* Quote Icon */}
                  <div className="relative">
                    <div className="absolute inset-0 blur-2xl bg-primary/20 rounded-full" />
                    <Quote className="relative h-12 w-12 text-primary" />
                  </div>

                  {/* Rating Stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-5 w-5 transition-all",
                          i < testimonials[currentIndex].rating
                            ? "fill-yellow-500 text-yellow-500"
                            : "text-muted-foreground/30"
                        )}
                      />
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl italic">
                    &ldquo;{testimonials[currentIndex].content}&rdquo;
                  </p>

                  {/* Author Info */}
                  <div className="flex flex-col items-center gap-3 pt-4">
                    <div className="h-16 w-16 rounded-full bg-linear-to-r from-primary/20 to-primary/10 flex items-center justify-center overflow-hidden">
                      <div className="relative h-12 w-12">
                        <Image
                          src={testimonials[currentIndex].avatar}
                          alt={testimonials[currentIndex].name}
                          fill
                          sizes="48px"
                          className="object-cover rounded-full"
                        />
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-lg">{testimonials[currentIndex].name}</p>
                      <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">{testimonials[currentIndex].date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 p-2 rounded-full bg-background shadow-lg border border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 p-2 rounded-full bg-background shadow-lg border border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                  setTimeout(() => setIsAutoPlaying(true), 10000);
                }}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  currentIndex === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-primary/30 hover:bg-primary/50"
                )}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Statistics Banner */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-all group">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <p className="text-sm font-medium">de satisfaction client</p>
            <p className="text-xs text-muted-foreground mt-1">Sur plus de 500 voyages</p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-all group">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <p className="text-sm font-medium">années d&apos;excellence</p>
            <p className="text-xs text-muted-foreground mt-1">Au service des voyageurs</p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-all group">
            <div className="text-3xl font-bold text-primary mb-2">100%</div>
            <p className="text-sm font-medium">clients fidélisés</p>
            <p className="text-xs text-muted-foreground mt-1">Recommandent nos services</p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 opacity-60">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            <span className="text-xs text-muted-foreground">Entreprises certifiées</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            <span className="text-xs text-muted-foreground">500+ clients satisfaits</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-primary" />
            <span className="text-xs text-muted-foreground">Note moyenne 4.9/5</span>
          </div>
        </div>
      </div>
    </section>
  );
}
