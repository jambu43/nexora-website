"use client";

import Link from "next/link";
import Image from "next/image";
import { Twitter, Instagram, Linkedin, Github } from "lucide-react";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="bg-gray-900 text-gray-400 py-20 border-t border-gray-100"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-8 h-8 brightness-0 invert opacity-80">
                <Image
                  src="/images/logo.png"
                  alt="Nexora Logo"
                  fill
                  className="object-contain" //Removed brightness/invert as it's often handled by parent div or better image asset, but keeping parent opacity
                />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Nexora</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              La plateforme de référence pour les freelances et créateurs digitaux.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-500 hover:text-white transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Produit", links: ["Fonctionnalités", "Tarifs", "Marketplace", "Entreprises"] },
            { title: "Ressources", links: ["Documentation", "Blog", "Community", "Aide"] },
            { title: "Légal", links: ["Confidentialité", "CGU", "Mentions Légales", "Cookies"] }
          ].map((col, idx) => (
            <div key={idx}>
              <h4 className="text-white font-medium mb-6 text-sm">
                {col.title}
              </h4>
              <ul className="space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="hover:text-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © 2025 Nexora Inc.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
