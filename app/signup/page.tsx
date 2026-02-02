"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Mail, Lock, User, Github, Sparkles } from "lucide-react";
import Image from "next/image";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-white flex">
      {/* Right Column - Presentation (Inverted for Signup) */}
      <div className="hidden lg:flex w-1/2 bg-gray-900 items-center justify-center relative overflow-hidden text-white">
         <div className="absolute inset-0 bg-linear-to-br from-brand-blue/20 to-brand-purple/20" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px]" />
         
         <div className="relative z-10 max-w-lg px-12 text-center">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               className="mb-12 inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
            >
               <Sparkles className="w-10 h-10 text-brand-yellow" />
            </motion.div>
            <h2 className="text-4xl font-black tracking-tight mb-6">Commencez l'aventure.</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
               Créez votre compte aujourd'hui et accédez à des milliers d'opportunités freelances et de ressources premiums.
            </p>
            
            <div className="mt-12 grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left">
                    <div className="text-3xl font-bold mb-1">10k+</div>
                    <div className="text-sm text-gray-400">Freelances actifs</div>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left">
                    <div className="text-3xl font-bold mb-1">500k€</div>
                    <div className="text-sm text-gray-400">Revenus générés</div>
                </div>
            </div>
         </div>
      </div>

      {/* Left Column - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-12 lg:px-24 xl:px-32 relative z-10 bg-white">
        <div className="mb-12">
           <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-8 group">
             <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
             Retour à l'accueil
           </Link>
           
           <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Créer un compte</h1>
           <p className="text-gray-500">Rejoignez Nexora gratuitement en quelques secondes.</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1.5">
               <label className="text-sm font-semibold text-gray-700">Prénom</label>
               <div className="relative group">
                 <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-brand-blue transition-colors" />
                 <input 
                   type="text" 
                   placeholder="Thomas"
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                 />
               </div>
             </div>
             <div className="space-y-1.5">
               <label className="text-sm font-semibold text-gray-700">Nom</label>
               <input 
                 type="text" 
                 placeholder="Dupont"
                 className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
               />
             </div>
          </div>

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
            <label className="text-sm font-semibold text-gray-700">Mot de passe</label>
            <div className="relative group">
              <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-brand-blue transition-colors" />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Au moins 8 caractères</p>
          </div>

          <div className="flex items-start gap-2 pt-2">
            <input type="checkbox" className="mt-1 rounded border-gray-300 text-brand-blue focus:ring-brand-blue" />
            <p className="text-sm text-gray-500">
               J'accepte les <Link href="#" className="text-gray-900 underline underline-offset-2">Conditions Générales</Link> et la <Link href="#" className="text-gray-900 underline underline-offset-2">Politique de Confidentialité</Link>.
            </p>
          </div>

          <button 
            type="submit"
            className="w-full bg-brand-blue text-white font-bold py-3.5 rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/30 active:scale-[0.98]"
          >
            Créer mon compte
          </button>
        </form>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Ou s'inscrire avec</span>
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
          Déjà un compte ?{" "}
          <Link href="/login" className="font-semibold text-brand-blue hover:text-cyan-600 transition-colors">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
