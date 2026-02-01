"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Download, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";

const SERVICES = [
  {
    id: 1,
    title: "Développement Web React & Next.js",
    author: "Thomas A.",
    price: "450€",
    rating: 5.0,
    image: "/images/service-web.png",
  },
  {
    id: 2,
    title: "Design UI/UX Application Mobile",
    author: "Sarah L.",
    price: "320€",
    rating: 4.9,
    image: "/images/service-design.png",
  },
  {
    id: 3,
    title: "Rédaction SEO & Copywriting",
    author: "Marc D.",
    price: "80€",
    rating: 4.8,
    image: "/images/service-copy.png",
  },
];

const PRODUCTS = [
  {
    id: 1,
    title: "Devenir Freelance à Succès 2025",
    type: "E-book",
    price: "29€",
    sales: 120,
    image: "/images/product-ebook.png",
  },
  {
    id: 2,
    title: "Masterclass Next.js & React",
    type: "Formation",
    price: "149€",
    sales: 85,
    image: "/images/product-course.png",
  },
  {
    id: 3,
    title: "Pack Templates & Contrats",
    type: "Fichier",
    price: "45€",
    sales: 340,
    image: "/images/product-templates.png",
  },
];

function ServiceCard({
  item,
  featured,
  index,
}: {
  item: (typeof SERVICES)[number];
  featured: boolean;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 transition-all duration-300 hover:shadow-lg hover:shadow-gray-100 hover:border-gray-200 ${
        featured ? "md:col-span-2 md:flex-row" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-gray-50 ${featured ? "md:w-2/5 aspect-square md:aspect-auto" : "aspect-[4/3]"}`}>
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Freelance</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-gray-900 fill-gray-900" />
            <span className="text-xs font-bold text-gray-900">{item.rating}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 tracking-tight leading-snug mb-2 group-hover:text-gray-600 transition-colors">
          {item.title}
        </h3>
        
        <p className="text-sm text-gray-500 mb-6">par <span className="text-gray-900 font-medium">{item.author}</span></p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-lg font-bold text-gray-900">{item.price}</span>
          <button type="button" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors inline-flex items-center gap-1 group/btn">
            Réserver <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function ProductCard({
  item,
  featured,
  index,
}: {
  item: (typeof PRODUCTS)[number];
  featured: boolean;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`group relative flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 transition-all duration-300 hover:shadow-lg hover:shadow-gray-100 hover:border-gray-200 ${
        featured ? "md:col-span-2 md:flex-row" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-gray-50 flex items-center justify-center p-8 ${featured ? "md:w-2/5" : "aspect-square"}`}>
        <div className="relative w-3/4 aspect-[4/5] shadow-2xl shadow-gray-200 rounded-lg overflow-hidden">
             <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
            />
        </div>
      </div>
      
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{item.type}</span>
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gray-50 border border-gray-100">
            <Download className="w-3 h-3 text-gray-500" />
            <span className="text-[10px] font-bold text-gray-600">{item.sales}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 tracking-tight leading-snug mb-2 group-hover:text-gray-600 transition-colors">
          {item.title}
        </h3>
        
        <p className="text-sm text-gray-500 mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Dispo immédiate
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-lg font-bold text-gray-900">{item.price}</span>
          <button type="button" className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors inline-flex items-center gap-1 group/btn">
            Acheter <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function MarketplacePreview() {
  const [activeTab, setActiveTab] = useState<"services" | "products">("services");

  return (
    <section id="products" className="py-24 sm:py-32 bg-gray-50/50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="h-px w-8 bg-gray-300"></span>
              <span className="text-xs font-bold tracking-widest text-gray-500 uppercase">Catalogue</span>
              <span className="h-px w-8 bg-gray-300"></span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight mb-8"
            >
              Les pépites de la semaine
            </motion.h2>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center bg-gray-100/50 p-1 rounded-full border border-gray-200"
            >
              <button
                onClick={() => setActiveTab("services")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "services"
                    ? "bg-white text-gray-900 shadow-sm border border-gray-100"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Services Freelance
              </button>
              <button
                onClick={() => setActiveTab("products")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "products"
                    ? "bg-white text-gray-900 shadow-sm border border-gray-100"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Produits Digitaux
              </button>
            </motion.div>
        </div>

        <div className="min-h-[380px]">
          <AnimatePresence mode="wait">
            {activeTab === "services" ? (
              <motion.div
                key="services"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                <ServiceCard item={SERVICES[0]} featured index={0} />
                <ServiceCard item={SERVICES[1]} featured={false} index={1} />
                <ServiceCard item={SERVICES[2]} featured={false} index={2} />
              </motion.div>
            ) : (
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                <ProductCard item={PRODUCTS[0]} featured index={0} />
                <ProductCard item={PRODUCTS[1]} featured={false} index={1} />
                <ProductCard item={PRODUCTS[2]} featured={false} index={2} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-300 bg-white transition-all font-medium text-sm group"
          >
            Voir tout le catalogue
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
