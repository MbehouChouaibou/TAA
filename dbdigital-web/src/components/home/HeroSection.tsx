"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Map } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden min-h-150 md:min-h-175 flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/siege.jpg"
          alt="Generale Voyage bus interior"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-start text-left gap-6 max-w-3xl">
          <Badge className="mb-4 bg-primary/90 text-primary-foreground hover:bg-primary/90 border-none">
            Voyagez ensemble, arrivez en toute sérénité
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            Generale Voyage
            <span className="block text-primary mt-2">Votre confort, notre priorité</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
            Une flotte moderne, des conducteurs expérimentés, des circuits sur mesure.
            Generale Voyage vous emmène partout en toute sécurité et confort.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90">
              <CreditCard className="h-5 w-5" />
              Demander un devis
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent text-white border-white hover:bg-white hover:text-primary">
              <Map className="h-5 w-5" />
              Découvrir nos circuits
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
