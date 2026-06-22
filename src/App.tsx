"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Cpu, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  LogOut, 
  LayoutDashboard,
  Users,
  Eye,
  Github
} from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import { Button } from "@/components/ui/button";
import { LoginPanel } from "@/src/components/LoginPanel";
import { Dashboard } from "@/src/components/Dashboard";

// Default initial testimonials
const INITIAL_TESTIMONIALS = [
  {
    quote:
      "L'intégration de scènes 3D interactives de haut niveau révolutionne directement les interfaces web. C'est fluide, accrocheur et moderne !",
    name: "Alexandre Dupont",
    designation: "Architecte UI Senior",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
  },
  {
    quote:
      "Les tracés vectoriels s'animent en arrière-plan d'une fluidité parfaite. Cela apporte une agréable finesse visuelle sans surcharger la mise en page.",
    name: "Isabelle Laurent",
    designation: "Directrice Artistique",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
  },
  {
    quote:
      "Une démonstration éclatante de composants interactifs. Les carrousels en rotation spatialisée fonctionnent de manière impeccable sur mobile comme sur desktop.",
    name: "Thomas Dubois",
    designation: "Lead Développeur Frontend",
    src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
  },
];

export default function App() {
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Dynamic customization states tweaked by the auth dashboard!
  const [floatingPathsCount, setFloatingPathsCount] = useState(36);
  const [backgroundTitle, setBackgroundTitle] = useState("Expérience Créative Fluide");
  const [testimonials, setTestimonials] = useState(INITIAL_TESTIMONIALS);

  // Handle successful login
  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    setIsLoginOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
  };

  // If logged in, prioritize the comprehensive interactive custom Dashboard!
  if (isLoggedIn) {
    return (
      <Dashboard
        userEmail={userEmail}
        onLogout={handleLogout}
        floatingPathsCount={floatingPathsCount}
        setFloatingPathsCount={setFloatingPathsCount}
        backgroundTitle={backgroundTitle}
        setBackgroundTitle={setBackgroundTitle}
        testimonials={testimonials}
        setTestimonials={setTestimonials}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#050508] text-white selection:bg-neutral-800 selection:text-white overflow-x-hidden font-sans relative">
      {/* Sticky Premium Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-neutral-900 bg-[#050508]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-sm tracking-tight text-neutral-150">Creative Design Space</p>
              <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">LANDING & PORTAL MODE</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Login button that triggers the sliding Login panel */}
            <Button
              id="header-login-btn"
              onClick={() => setIsLoginOpen(true)}
              className="h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs tracking-wider flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-900/10 active:scale-[0.98] transition-all"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Se Connecter (Dashboard)
            </Button>
          </div>
        </div>
      </header>

      {/* Main Landing experience */}
      <main className="relative flex flex-col justify-center min-h-[calc(100vh-160px)] py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
          {/* LANDING SECTION: Spline Interactive 3D (Visualisation Spatiale only) */}
          <section id="interactive-3d" className="scroll-mt-20 w-full">
            <div className="mb-10 text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3">
                <Cpu className="w-3.5 h-3.5" />
                MODÈLE INTERACTIF 3D
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-sans">
                Visualisation Spatiale
              </h2>
              <p className="text-sm text-neutral-400 mt-2 font-sans">
                Survolez la scène 3D pour faire pivoter ou interagir en temps réel. La scène interactive est fluide et immersive.
              </p>
            </div>

            <Card className="w-full h-[540px] bg-neutral-950 border border-neutral-900/80 relative overflow-hidden rounded-3xl shadow-2xl">
              {/* Backglow Spotlight effect */}
              <Spotlight
                className="-top-40 left-0 md:left-64 md:-top-20"
                fill="#3b82f6"
              />

              <div className="flex flex-col lg:flex-row h-full">
                {/* Visual panel text descriptors */}
                <div className="flex-1 p-8 md:p-12 relative z-10 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-neutral-900/80 h-1/2 lg:h-full">
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Haute Performance Graphique</span>
                  <h3 className="text-3xl lg:text-4xl font-black bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-500 tracking-tight mt-2 leading-tight font-sans">
                    Immersion 3D Sans Friction
                  </h3>
                  <p className="mt-4 text-neutral-400 text-sm leading-relaxed font-sans">
                    Ajoutez une dimension supplémentaire à l&apos;expérience utilisateur en intégrant des fichiers Spline. 
                    Maniable instantanément à la souris ou au touch-tactile.
                  </p>

                  <div className="mt-8 flex items-center gap-3">
                    <Button
                      variant="default"
                      onClick={() => setIsLoginOpen(true)}
                      className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold h-11 px-5 cursor-pointer active:scale-95 transition-all"
                    >
                      Essayer le Workspace & Se Connecter
                    </Button>
                    <span className="text-[11px] font-mono text-neutral-500">
                      Rendu: Spline Tool Runtime
                    </span>
                  </div>
                </div>

                {/* Actual lazy-loaded canvas container */}
                <div className="flex-1 relative bg-black/50 h-1/2 lg:h-full">
                  <SplineScene 
                    scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </Card>
          </section>
        </div>
      </main>

      {/* Sliding login configuration drawer panel */}
      <AnimatePresence>
        {isLoginOpen && (
          <LoginPanel 
            isOpen={isLoginOpen} 
            onClose={() => setIsLoginOpen(false)} 
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </AnimatePresence>

      {/* Main landing footer */}
      <footer className="w-full border-t border-neutral-900 bg-black/40 py-10 mt-16">
        <div className="max-w-7xl mx-auto px-6 h-full flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-xs text-neutral-500">
            © 2026 Component Architecture Hub. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-mono text-neutral-400">STATUS DU COEUR DE SYSTÈME: OPÉRATIONNEL</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
