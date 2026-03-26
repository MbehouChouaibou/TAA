"use client";

import * as React from "react";
import Image from "next/image";
import { Bus, Wifi, Battery, Users, Wind, Coffee, ChevronRight, Star } from "lucide-react";

const fleet = [
  { 
    type: "Bus Standard", 
    capacity: "50-60 places", 
    price: "À partir de 450€/jour",
    features: [
      { icon: Wind, name: "Climatisation", description: "Température idéale" },
      { icon: Users, name: "Toilettes", description: "Confort à bord" },
      { icon: Bus, name: "Espace bagages", description: "Grand volume" }
    ],
    image: "/interieure-bus.jpg",
    badge: "Populaire",
    rating: 4.5
  },
  { 
    type: "Bus Premium", 
    capacity: "50-60 places", 
    price: "À partir de 650€/jour",
    features: [
      { icon: Wifi, name: "Wifi haut débit", description: "Connexion gratuite" },
      { icon: Battery, name: "Prises USB", description: "Chargez vos appareils" },
      { icon: Wind, name: "Sièges inclinables", description: "Confort optimal" },
      { icon: Users, name: "Espace jambe", description: "Renforcé" }
    ],
    image: "/interieure-bus.jpg",
    badge: "Premium",
    rating: 4.9
  },
  { 
    type: "Minibus & Vans", 
    capacity: "9-20 places", 
    price: "À partir de 280€/jour",
    features: [
      { icon: Users, name: "Confortable", description: "Pour petits groupes" },
      { icon: Star, name: "Idéal petits groupes", description: "Flexibilité totale" },
      { icon: Coffee, name: "Flexible", description: "Adapté à vos besoins" }
    ],
    image: "/agent-agence.jpg",
    badge: "Économique",
    rating: 4.7
  },
];

export function FleetSection() {
  const [selectedBus, setSelectedBus] = React.useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre Flotte</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Des véhicules modernes et confortables pour tous vos déplacements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fleet.map((bus, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setSelectedBus(index)}
              onMouseLeave={() => setSelectedBus(null)}
            >
              {/* Card Container */}
              <div className="relative bg-background rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={bus.image}
                    alt={bus.type}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      bus.badge === "Premium" 
                        ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-white"
                        : bus.badge === "Populaire"
                        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                        : "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                    }`}>
                      {bus.badge}
                    </div>
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-black/60 backdrop-blur-md rounded-lg px-2 py-1 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                      <span className="text-xs font-semibold text-white">{bus.rating}</span>
                    </div>
                  </div>
                  
                  {/* Type Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{bus.type}</h3>
                    <p className="text-sm text-white/80">{bus.capacity}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Price */}
                  <div className="mb-4 pb-4 border-b border-border">
                    <p className="text-2xl font-bold text-primary">{bus.price}</p>
                    <p className="text-xs text-muted-foreground">par jour, chauffeur inclus</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    {bus.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 group/feature">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover/feature:bg-primary/20 transition-colors">
                          <feature.icon className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{feature.name}</p>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover/feature:opacity-100 transition-all group-hover/feature:translate-x-1" />
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className="mt-6 w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group/btn">
                    Réserver ce véhicule
                    <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>

                {/* Decorative Element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Fleet Features Banner */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Bus className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Flotte entretenue</p>
                <p className="text-sm text-muted-foreground">Véhicules récents et bien équipés</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Chauffeurs expérimentés</p>
                <p className="text-sm text-muted-foreground">Professionnels et courtois</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Wifi className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Équipements modernes</p>
                <p className="text-sm text-muted-foreground">Pour un voyage confortable</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}