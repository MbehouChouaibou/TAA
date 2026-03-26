"use client";

import * as React from "react";
import { Shield, Bus, Clock, CreditCard, Leaf, Heart, ChevronRight } from "lucide-react";

const engagements = [
  { 
    icon: Shield, 
    title: "Sécurité avant tout", 
    desc: "Flotte entretenue, conducteurs expérimentés",
    color: "from-blue-500/20 to-blue-600/10",
    iconColor: "text-blue-600"
  },
  { 
    icon: Bus, 
    title: "Confort à bord", 
    desc: "Climatisation, wifi, prises USB, sièges ergonomiques",
    color: "from-green-500/20 to-green-600/10",
    iconColor: "text-green-600"
  },
  { 
    icon: Clock, 
    title: "Ponctualité", 
    desc: "Respect des horaires garanti avec suivi GPS",
    color: "from-purple-500/20 to-purple-600/10",
    iconColor: "text-purple-600"
  },
  { 
    icon: CreditCard, 
    title: "Tarifs transparents", 
    desc: "Devis détaillé sans surprise",
    color: "from-orange-500/20 to-orange-600/10",
    iconColor: "text-orange-600"
  },
  { 
    icon: Leaf, 
    title: "Éco-responsabilité", 
    desc: "Flotte aux normes Euro 6",
    color: "from-emerald-500/20 to-emerald-600/10",
    iconColor: "text-emerald-600"
  },
  { 
    icon: Heart, 
    title: "Service personnalisé", 
    desc: "À l'écoute de vos besoins",
    color: "from-red-500/20 to-red-600/10",
    iconColor: "text-red-600"
  },
];

export function EngagementsSection() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Engagements</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pourquoi choisir Generale Voyage ? Notre promesse envers vous
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {engagements.map((item, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Animated Background Gradient */}
              <div 
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              
              {/* Card Content */}
              <div className="relative bg-background/50 backdrop-blur-sm rounded-2xl p-6 border border-border hover:border-primary/20 transition-all duration-300 group-hover:shadow-xl">
                <div className="flex flex-col items-center text-center gap-4">
                  {/* Icon Container with Animation */}
                  <div className={`relative`}>
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} blur-xl transition-all duration-500 group-hover:blur-2xl opacity-0 group-hover:opacity-100`} />
                    <div className={`relative h-16 w-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <item.icon className={`h-8 w-8 ${item.iconColor} transition-all duration-300 group-hover:scale-110`} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-xl group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.desc}
                  </p>

                  {/* Animated Underline on Hover */}
                  <div className="relative w-full">
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-12" />
                  </div>

                  {/* Learn More Link */}
                  <div className="mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <button className="text-xs font-medium text-primary flex items-center gap-1 hover:gap-2 transition-all">
                      En savoir plus
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
                <div className={`absolute top-0 right-0 w-8 h-8 bg-gradient-to-br ${item.color} transform rotate-45 translate-x-4 -translate-y-4 transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2`} />
              </div>
            </div>
          ))}
        </div>

        {/* Stats Counter Section */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">15+</div>
              <p className="text-sm text-muted-foreground mt-1">Années d'expérience</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">500+</div>
              <p className="text-sm text-muted-foreground mt-1">Clients satisfaits</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
              <p className="text-sm text-muted-foreground mt-1">Véhicules modernes</p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
              <p className="text-sm text-muted-foreground mt-1">Taux de ponctualité</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}