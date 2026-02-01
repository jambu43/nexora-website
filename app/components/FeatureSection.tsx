"use client";

import { motion } from "framer-motion";
import { Search, ShieldCheck, Rocket, Zap, ArrowRight, CheckCircle2 } from "lucide-react";

const FEATURES = [
  {
    icon: Search,
    title: "Recherche Intelligente",
    description: "Algorithme de matching précis pour connecter instantanément besoins et compétences.",
    stats: "98% de pertinence",
    highlight: true
  },
  {
    icon: ShieldCheck,
    title: "Paiements Sécurisés",
    description: "Vos fonds sont bloqués et sécurisés jusqu'à la validation finale de la mission.",
    stats: "Zéro risque",
    highlight: false
  },
  {
    icon: Rocket,
    title: "Accélération de Carrière",
    description: "Outils de gestion, facturation et analytics pour scale votre activité.",
    stats: "+30% de revenus",
    highlight: false
  },
  {
    icon: Zap,
    title: "Performance Maximale",
    description: "Une infrastructure optimisée pour des échanges fluides et sans latence.",
    stats: "< 100ms",
    highlight: true
  }
];

export default function FeatureSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 mix-blend-multiply pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="h-px w-8 bg-brand-blue/50"></span>
              <span className="text-xs font-bold tracking-widest text-brand-blue uppercase">Pourquoi Nexora</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-medium text-gray-900 tracking-tight"
            >
              Conçu pour l'excellence. <br/>
              <span className="text-gray-400">Sans compromis.</span>
            </motion.h2>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 max-w-md leading-relaxed font-light"
          >
            Une suite d'outils puissants orchestrée dans une interface épurée, pensée pour les professionnels exigeants.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className={`group relative p-8 md:p-10 rounded-2xl bg-gray-50/50 hover:bg-white border border-gray-100 transition-all duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-gray-200/80 flex flex-col justify-between overflow-hidden ${
                index === 0 || index === 3 ? "md:col-span-2" : "md:col-span-1"
              }`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-brand-blue transition-colors" />
              </div>

              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-8 transition-colors duration-500 ${feature.highlight ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' : 'bg-white text-gray-900 border border-gray-100'}`}>
                  <feature.icon className="w-6 h-6" strokeWidth={1.5} />
                </div>
                
                <h3 className="text-2xl font-semibold text-gray-900 tracking-tight mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>

              <div className="pt-8 mt-auto border-t border-gray-100/50 flex items-center gap-2">
                 <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                 <span className="text-sm font-medium text-gray-600">{feature.stats}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
