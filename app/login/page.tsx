"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, Github, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Column - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-12 lg:px-24 xl:px-32 relative z-10">
        <div className="mb-12">
           <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-8 group">
             <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
             Retour à l'accueil
           </Link>
           
           <div className="flex items-center gap-2 mb-2">
             <div className="relative w-8 h-8">
                <Image src="/images/logo.png" alt="Nexora" fill className="object-contain" />
             </div>
             <span className="text-xl font-bold text-gray-900">Nexora</span>
           </div>
           
           <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Bon retour parmi nous</h1>
           <p className="text-gray-500">Entrez vos coordonnées pour accéder à votre compte.</p>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <div className="relative group">
              <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-brand-blue transition-colors" />
              <input 
                type="email" 
                placeholder="exemple@email.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-700">Mot de passe</label>
              <Link href="#" className="text-xs font-medium text-brand-blue hover:text-cyan-600">Mot de passe oublié ?</Link>
            </div>
            <div className="relative group">
              <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-brand-blue transition-colors" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-black transition-all shadow-lg shadow-gray-200 active:scale-[0.98]"
          >
            Se connecter
          </button>
        </form>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Ou continuer avec</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <Github className="w-5 h-5" />
              <span className="text-sm font-medium text-gray-700">Github</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
               <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              <span className="text-sm font-medium text-gray-700">Google</span>
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          Pas encore de compte ?{" "}
          <Link href="/signup" className="font-semibold text-brand-blue hover:text-cyan-600 transition-colors">
            S'inscrire gratuitement
          </Link>
        </p>
      </div>

      {/* Right Column - Presentation */}
      <div className="hidden lg:flex w-1/2 bg-gray-50 items-center justify-center relative overflow-hidden">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50" />
         
         <div className="relative z-10 max-w-md">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               className="bg-white rounded-3xl p-8 border border-gray-100 shadow-2xl shadow-gray-100"
            >
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                 </div>
                 <div>
                    <h3 className="font-bold text-gray-900">Freelance vérifié</h3>
                    <p className="text-sm text-gray-500">Accès immédiat</p>
                 </div>
               </div>
               <div className="space-y-4">
                  <div className="h-2 w-3/4 bg-gray-100 rounded-full animate-pulse" />
                  <div className="h-2 w-full bg-gray-100 rounded-full animate-pulse delay-75" />
                  <div className="h-2 w-5/6 bg-gray-100 rounded-full animate-pulse delay-150" />
               </div>
               <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-semibold text-gray-500 uppercase">Revenus ce mois</span>
                     <span className="text-xs font-bold text-green-600">+12.5%</span>
                  </div>
                  <div className="text-2xl font-black text-gray-900">4,250.00€</div>
               </div>
            </motion.div>
            
            <div className="mt-12 text-center">
               <h2 className="text-2xl font-bold text-gray-900 mb-2">Gérez votre activité</h2>
               <p className="text-gray-500">Rejoignez la communauté Nexora et propulsez votre carrière au niveau supérieur.</p>
            </div>
         </div>
      </div>
    </div>
  );
}
