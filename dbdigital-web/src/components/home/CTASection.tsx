"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { 
  Bus, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  Clock,
  Shield,
  Award,
  Heart
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Accueil", href: "/" },
    { name: "Nos Services", href: "/services" },
    { name: "Notre Flotte", href: "/fleet" },
    { name: "Circuits & Destinations", href: "/circuits" },
    { name: "Devis & Réservation", href: "/quote" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "Transport de Groupe", href: "/services/groupe" },
    { name: "Circuits Touristiques", href: "/services/circuits" },
    { name: "Location avec Chauffeur", href: "/services/location" },
    { name: "Événements d'Entreprise", href: "/services/evenements" },
    { name: "Sorties Scolaires", href: "/services/scolaires" },
    { name: "Transferts Aéroport", href: "/services/transferts" },
  ];

  const socialLinks = [
    { icon: FaFacebook, href: "https://facebook.com", label: "Facebook" },
    { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
    { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
    { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-background to-muted/50 border-t border-border">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
      
      <div className="container mx-auto px-4 md:px-6 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-white p-1 flex items-center justify-center">
                <Image
                  src="/Logo.png"
                  alt="Generale Voyage"
                  width={81}
                  height={107}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">Generale Voyage</p>
                <p className="text-xs text-muted-foreground">Voyagez ensemble, arrivez en toute sérénité</p>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground leading-relaxed">
              Spécialiste du voyage collectif confortable et sécurisé depuis plus de 15 ans. 
              Nous proposons des solutions de transport adaptées à tous vos besoins.
            </p>
            
            {/* Trust Badges */}
            <div className="flex gap-3 pt-2">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Shield className="h-3 w-3 text-primary" />
                <span>Agréé</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Award className="h-3 w-3 text-primary" />
                <span>Certifié</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Heart className="h-3 w-3 text-primary" />
                <span>Recommandé</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <ChevronRight className="h-4 w-4 text-primary" />
              Liens rapides
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <ChevronRight className="h-4 w-4 text-primary" />
              Nos Services
            </h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <ChevronRight className="h-4 w-4 text-primary" />
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>123 Avenue des Voyages, 75001 Paris, France</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <a href="tel:+33123456789" className="hover:text-primary transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <a href="mailto:contact@generalvoyage.fr" className="hover:text-primary transition-colors">
                  contact@generalvoyage.fr
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Lun-Ven: 9h00 - 19h00 | Sam: 10h00 - 17h00</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h4 className="text-sm font-medium text-foreground mb-3">Suivez-nous</h4>
              <div className="flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 w-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-sm font-medium text-foreground">Recevez nos offres exclusives</p>
              <p className="text-xs text-muted-foreground">Inscrivez-vous à notre newsletter</p>
            </div>
            <form className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 md:w-64 px-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all whitespace-nowrap">
                S&apos;abonner
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © {currentYear} Generale Voyage. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <Link href="/mentions-legales" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Mentions légales
              </Link>
              <Link href="/confidentialite" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Politique de confidentialité
              </Link>
              <Link href="/cgv" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                CGV
              </Link>
            </div>
          </div>
        </div>

        {/* Certifications Badge */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-4 w-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">Licence de transport de voyageurs</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Award className="h-4 w-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">Agrément Éducation Nationale</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bus className="h-4 w-4 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">Flotte aux normes Euro 6</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
