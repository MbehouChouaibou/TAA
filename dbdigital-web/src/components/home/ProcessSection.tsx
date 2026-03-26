"use client";

import * as React from "react";
import { FileText, PenTool, CheckCircle, Bus, ChevronRight, Calendar, Users, CreditCard } from "lucide-react";

const steps = [
  { 
    step: "1", 
    title: "Demande de devis", 
    desc: "Contactez-nous avec votre projet, vos dates et le nombre de participants",
    icon: FileText,
    color: "from-blue-500 to-cyan-500",
    details: ["Formulaire en ligne", "Réponse sous 24h", "Devis personnalisé"]
  },
  { 
    step: "2", 
    title: "Proposition sur mesure", 
    desc: "Devis détaillé avec options et recommandations adaptées",
    icon: PenTool,
    color: "from-purple-500 to-pink-500",
    details: ["Choix du véhicule", "Itinéraire personnalisé", "Services inclus"]
  },
  { 
    step: "3", 
    title: "Validation", 
    desc: "Vous validez, nous réservons l'ensemble des prestations",
    icon: CheckCircle,
    color: "from-green-500 to-emerald-500",
    details: ["Contrat sécurisé", "Acompte 30%", "Confirmation immédiate"]
  },
  { 
    step: "4", 
    title: "Départ serein", 
    desc: "Profitez du voyage en toute tranquillité avec notre suivi",
    icon: Bus,
    color: "from-orange-500 to-red-500",
    details: ["Chauffeur à l'heure", "Assistance 24/7", "Satisfaction garantie"]
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = React.useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Organisation d'un Voyage</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            En 4 étapes simples, nous vous accompagnons pour créer le voyage parfait
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
              >
                {/* Step Card */}
                <div className={`
                  relative bg-background rounded-2xl p-6 text-center transition-all duration-500
                  ${activeStep === index ? 'transform -translate-y-2 shadow-2xl' : 'shadow-lg hover:shadow-xl'}
                  border border-border hover:border-primary/30
                `}>
                  
                  {/* Step Number with Icon */}
                  <div className="relative mb-6">
                    <div className={`
                      absolute inset-0 rounded-full bg-gradient-to-r ${step.color} blur-xl opacity-0 
                      transition-opacity duration-500 ${activeStep === index ? 'opacity-50' : ''}
                    `} />
                    <div className={`
                      relative h-20 w-20 mx-auto rounded-full bg-gradient-to-r ${step.color} 
                      flex items-center justify-center transition-all duration-500
                      ${activeStep === index ? 'scale-110 shadow-lg' : ''}
                    `}>
                      <step.icon className="h-8 w-8 text-white" />
                      <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">{step.step}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{step.desc}</p>

                  {/* Details List - Appears on hover */}
                  <div className={`
                    overflow-hidden transition-all duration-500
                    ${activeStep === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}
                  `}>
                    <ul className="space-y-2 pt-4 border-t border-border">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <ChevronRight className="h-3 w-3 text-primary flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Connector Arrow for Mobile */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <ChevronRight className="h-6 w-6 text-primary rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-xl bg-primary/5">
            <div className="text-2xl font-bold text-primary">24h</div>
            <p className="text-xs text-muted-foreground">Délai de réponse</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-primary/5">
            <div className="text-2xl font-bold text-primary">100%</div>
            <p className="text-xs text-muted-foreground">Devis personnalisés</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-primary/5">
            <div className="text-2xl font-bold text-primary">7j/7</div>
            <p className="text-xs text-muted-foreground">Assistance disponible</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-primary/5">
            <div className="text-2xl font-bold text-primary">0</div>
            <p className="text-xs text-muted-foreground">Frais cachés</p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-12 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Prêt à organiser votre voyage ?</p>
                <p className="text-sm text-muted-foreground">Contactez-nous dès maintenant pour un devis gratuit</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all transform hover:scale-105 flex items-center gap-2 group">
              Commencer mon projet
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}