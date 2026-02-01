"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass py-3 shadow-sm" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div
                className={`relative group-hover:scale-110 transition-all duration-300 ${
                  isScrolled ? "" : "brightness-0 invert"
                }`}
              >
                <Image
                  src="/images/logo.png"
                  alt="Nexora Logo"
                  width={150}
                  height={150}
                  className="object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="#services"
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? "text-gray-600 hover:text-brand-blue" : "text-white/90 hover:text-white"
                }`}
              >
                Services
              </Link>
              <Link
                href="#products"
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? "text-gray-600 hover:text-brand-blue" : "text-white/90 hover:text-white"
                }`}
              >
                Produits Digitaux
              </Link>
              <Link
                href="#about"
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? "text-gray-600 hover:text-brand-blue" : "text-white/90 hover:text-white"
                }`}
              >
                À propos
              </Link>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="/login"
                className={`text-sm font-medium transition-colors ${
                  isScrolled ? "text-gray-600 hover:text-brand-blue" : "text-white/90 hover:text-white"
                }`}
              >
                Connexion
              </Link>
              <Link
                href="/signup"
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all hover:scale-105 ${
                  isScrolled
                    ? "text-black bg-brand-blue hover:bg-blue-600 shadow-lg shadow-blue-500/30"
                    : "text-gray-900 bg-white hover:bg-white/95 shadow-lg"
                }`}
              >
                S&apos;inscrire
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 transition-colors ${
                isScrolled ? "text-gray-600 hover:text-brand-blue" : "text-white/90 hover:text-white"
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-24 px-4 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <Link
                href="#services"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-800 hover:text-brand-blue"
              >
                Services
              </Link>
              <Link
                href="#products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-800 hover:text-brand-blue"
              >
                Produits Digitaux
              </Link>
              <Link
                href="#about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-800 hover:text-brand-blue"
              >
                À propos
              </Link>
              <div className="w-full h-px bg-gray-100 my-2" />
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-800 hover:text-brand-blue"
              >
                Connexion
              </Link>
              <Link
                href="/signup"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-3 text-lg font-medium text-black bg-brand-blue rounded-full shadow-lg shadow-blue-500/30"
              >
                S'inscrire
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
