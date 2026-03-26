"use client";

import * as React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/types/ui/carousel";
import { School, MapPin, Bus, Award, ChevronRight } from "lucide-react";

const services = [
  {
    icon: School,
    title: "Transport de Groupe",
    description: "Sorties scolaires, voyages associatifs, séminaires d'entreprise",
    features: [
      "Sorties scolaires & centres de loisirs",
      "Voyages associatifs & clubs",
      "Séminaires & événements d'entreprise",
    ],
    image: "/interieure-bus.jpg",
  },
  {
    icon: MapPin,
    title: "Circuits Touristiques",
    description: "Découvrez les plus belles destinations",
    features: [
      "Circuits à la journée",
      "Séjours multi-jours",
      "Circuits sur mesure",
    ],
    image: "/agent-agence.jpg",
  },
  {
    icon: Bus,
    title: "Location avec Chauffeur",
    description: "Pour tous vos événements spéciaux",
    features: [
      "Mariages & événements familiaux",
      "Transferts aéroports & gares",
      "Location simple",
    ],
    image: "/interieure-bus.jpg",
  },
  {
    icon: Award,
    title: "Flotte Haut de Gamme",
    description: "Confort et modernité",
    features: [
      "Bus standards (50-60 places)",
      "Bus premium (Wifi, USB)",
      "Minibus & vans (9-20 places)",
    ],
    image: "/agent-agence.jpg",
  },
];

export function ServicesSection() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Des solutions de transport adaptées à tous vos besoins
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <Carousel
            setApi={setApi}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent className="-ml-4">
              {services.map((service, index) => (
                <CarouselItem 
                  key={index} 
                  className="pl-4 basis-full md:basis-1/2 lg:basis-1/3"
                >
                  <div className="h-full">
                    <div className="group relative overflow-hidden rounded-2xl bg-background shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                      {/* Fixed Height Image Container */}
                      <div className="relative h-72 w-full overflow-hidden flex-shrink-0">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                        
                        {/* Icon on Image */}
                        <div className="absolute top-4 left-4">
                          <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                            <service.icon className="h-6 w-6 text-white" />
                          </div>
                        </div>
                      </div>

                      {/* Flexible Content Container */}
                      <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4">
                          {service.description}
                        </p>
                        <ul className="space-y-2 mt-auto">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                              <span className="line-clamp-1">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Navigation Buttons */}
            <CarouselPrevious className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white shadow-lg border-none z-10" />
            <CarouselNext className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white shadow-lg border-none z-10" />
            
            {/* Custom Pagination Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === index + 1
                      ? "w-8 bg-primary"
                      : "w-2 bg-primary/30 hover:bg-primary/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
