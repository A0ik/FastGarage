"use client";

import ShaderBackground from "@/components/ui/shader-background";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { TestimonialsSection } from "@/components/blocks/testimonials-with-marquee";
import { Pricing } from "@/components/blocks/pricing";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Car, Sparkles, Home } from "lucide-react";
import Link from "next/link";

const testimonials = [
  {
    author: {
      name: "Marie Dupont",
      handle: "@marie_d",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "Service impeccable ! Ma voiture n'a jamais été aussi propre. L'équipe est professionnelle et très minutieuse dans son travail."
  },
  {
    author: {
      name: "Thomas Laurent",
      handle: "@thomas_l",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "Excellent travail sur mon canapé ! Les taches ont complètement disparu. Le service à domicile est vraiment pratique."
  },
  {
    author: {
      name: "Sophie Martin",
      handle: "@sophie_m",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "Un travail minutieux et soigné. Le souci du détail est vraiment leur signature ! Ma voiture brille comme au premier jour."
  },
  {
    author: {
      name: "David Richard",
      handle: "@david_r",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    text: "Service rapide et efficace ! L'équipe est ponctuelle, professionnelle et le résultat est exceptionnel."
  }
];

const pricingPlans = [
  {
    name: "ESSENTIEL",
    price: "90",
    yearlyPrice: "90",
    period: "",
    features: [
      "Aspiration complète intérieur",
      "Nettoyage vitres intérieures",
      "Dépoussiérage tableau de bord",
      "Nettoyage sièges textiles",
      "Désodorisation habitacle",
    ],
    description: "Parfait pour un nettoyage régulier",
    buttonText: "Réserver",
    href: "tel:0687452319",
    isPopular: false,
  },
  {
    name: "PACK LAVAGE",
    price: "110",
    yearlyPrice: "110",
    period: "",
    features: [
      "Tout du forfait Essentiel",
      "Lavage extérieur complet",
      "Nettoyage jantes & pneus",
      "Lustrage carrosserie",
      "Protection brillance",
    ],
    description: "Le plus populaire pour un résultat complet",
    buttonText: "Réserver",
    href: "tel:0687452319",
    isPopular: true,
  },
  {
    name: "PREMIUM",
    price: "170",
    yearlyPrice: "170",
    period: "",
    features: [
      "Tous les services précédents",
      "Nettoyage moteur complet",
      "Traitement & nutrition cuirs",
      "Polish léger carrosserie",
      "Protection céramique",
      "Finition premium garantie",
    ],
    description: "Pour un résultat exceptionnel",
    buttonText: "Réserver",
    href: "tel:0687452319",
    isPopular: false,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ShaderBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-lg border-b border-border z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              FastLavage
            </h1>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
                Tarifs
              </Link>
              <Link href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                Avis
              </Link>
              <Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
            <a href="tel:0687452319">
              <InteractiveHoverButton text="Appeler" className="hidden md:block" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
              Nettoyage automobile professionnel
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Le souci du détail, notre signature. Service premium à domicile pour votre véhicule et votre intérieur.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:0687452319">
                <InteractiveHoverButton text="06 87 45 23 19" className="w-full sm:w-auto px-8 py-4 text-lg" />
              </a>
              <a href="#pricing">
                <button className="px-8 py-4 rounded-full border border-border hover:bg-muted/50 transition-colors font-semibold">
                  Voir les tarifs
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "100+", label: "Véhicules traités" },
              { number: "100%", label: "Satisfaction client" },
              { number: "5.0", label: "Note moyenne" },
              { number: "35km", label: "Rayon d'intervention" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-br from-primary to-primary/60 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-6xl font-bold mb-4">
              Nos <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Services</span>
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Des prestations professionnelles adaptées à tous vos besoins
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: <Car className="w-8 h-8" />,
                title: "Nettoyage Automobile",
                description: "Intérieur et extérieur complets avec finition premium"
              },
              {
                icon: <Home className="w-8 h-8" />,
                title: "Service à Domicile",
                description: "Nous venons directement chez vous avec tout l'équipement"
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: "Detailing Premium",
                description: "Polish, traitement céramique et protection longue durée"
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-2xl border border-border bg-card hover:border-primary transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold mb-3">{service.title}</h4>
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing">
        <Pricing
          plans={pricingPlans}
          title="Tarifs Simples et Transparents"
          description="Choisissez la formule qui vous convient"
        />
      </section>

      {/* Testimonials Section */}
      <section id="testimonials">
        <TestimonialsSection
          title="Ils nous font confiance"
          description="Rejoignez nos clients satisfaits qui ont fait confiance à FastLavage"
          testimonials={testimonials}
        />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-6xl font-bold mb-4">
              Contactez-<span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">nous</span>
            </h3>
            <p className="text-xl text-muted-foreground">
              Prenez rendez-vous dès maintenant
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: <Phone className="w-8 h-8" />,
                title: "Téléphone",
                value: "06 87 45 23 19",
                href: "tel:0687452319"
              },
              {
                icon: <MapPin className="w-8 h-8" />,
                title: "Zone d'intervention",
                value: "Rayon de 35 km",
                href: null
              },
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Horaires",
                value: "Lun-Sam : 8h-19h",
                href: null
              },
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-8 rounded-2xl border border-border bg-card hover:border-primary transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">
                  {contact.icon}
                </div>
                <h4 className="text-xl font-bold mb-2">{contact.title}</h4>
                {contact.href ? (
                  <a href={contact.href} className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors">
                    {contact.value}
                  </a>
                ) : (
                  <p className="text-muted-foreground">{contact.value}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold text-xl mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                FastLavage
              </h5>
              <p className="text-muted-foreground text-sm">
                Service professionnel de nettoyage automobile et canapé à domicile.
              </p>
            </div>
            <div>
              <h6 className="font-bold mb-4">Navigation</h6>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#services" className="hover:text-primary transition-colors">Services</Link></li>
                <li><Link href="#pricing" className="hover:text-primary transition-colors">Tarifs</Link></li>
                <li><Link href="#testimonials" className="hover:text-primary transition-colors">Avis</Link></li>
                <li><Link href="#contact" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-4">Services</h6>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Nettoyage Automobile</li>
                <li>Nettoyage Canapé</li>
                <li>Detailing Premium</li>
                <li>Service Express</li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-4">Contact</h6>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="tel:0687452319" className="hover:text-primary transition-colors">06 87 45 23 19</a></li>
                <li>Zone : 35 km</li>
                <li>Lun-Sam : 8h-19h</li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground pt-8 border-t border-border">
            <p>&copy; 2025 FastLavage. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
