"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import { X, Sparkles, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  Ripple,
  AuthTabs,
  TechOrbitDisplay,
  BoxReveal,
  BottomGradient
} from "@/components/ui/modern-animated-sign-in";

interface LoginPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

const iconsArray = [
  {
    component: () => (
      <img
        width={30}
        height={30}
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
        alt="HTML5"
        className="opacity-80 hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    ),
    className: "w-[30px] h-[30px] border-none bg-transparent flex items-center justify-center",
    duration: 25,
    delay: 5,
    radius: 90,
    path: false,
    reverse: false,
  },
  {
    component: () => (
      <img
        width={30}
        height={30}
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
        alt="CSS3"
        className="opacity-80 hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    ),
    className: "w-[30px] h-[30px] border-none bg-transparent flex items-center justify-center",
    duration: 25,
    delay: 15,
    radius: 90,
    path: false,
    reverse: false,
  },
  {
    component: () => (
      <img
        width={35}
        height={35}
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg"
        alt="TypeScript"
        className="opacity-90 hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    ),
    className: "w-[35px] h-[35px] border-none bg-transparent flex items-center justify-center",
    radius: 170,
    duration: 30,
    delay: 10,
    path: false,
    reverse: false,
  },
  {
    component: () => (
      <img
        width={35}
        height={35}
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
        alt="JavaScript"
        className="opacity-80 hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    ),
    className: "w-[35px] h-[35px] border-none bg-transparent flex items-center justify-center",
    radius: 170,
    duration: 30,
    delay: 25,
    path: false,
    reverse: false,
  },
  {
    component: () => (
      <img
        width={32}
        height={32}
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
        alt="TailwindCSS"
        className="opacity-90 hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    ),
    className: "w-[32px] h-[32px] border-none bg-transparent flex items-center justify-center",
    duration: 28,
    delay: 8,
    radius: 130,
    path: false,
    reverse: true,
  },
  {
    component: () => (
      <img
        width={40}
        height={40}
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
        alt="React"
        className="opacity-95 hover:opacity-100 transition-opacity animate-pulse"
        referrerPolicy="no-referrer"
      />
    ),
    className: "w-[40px] h-[40px] border-none bg-transparent flex items-center justify-center",
    radius: 230,
    duration: 35,
    delay: 0,
    path: false,
    reverse: true,
  },
  {
    component: () => (
      <img
        width={32}
        height={32}
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg"
        alt="Figma"
        className="opacity-80 hover:opacity-100 transition-opacity"
        referrerPolicy="no-referrer"
      />
    ),
    className: "w-[32px] h-[32px] border-none bg-transparent flex items-center justify-center",
    radius: 230,
    duration: 35,
    delay: 18,
    path: false,
    reverse: true,
  },
];

export function LoginPanel({ isOpen, onClose, onLoginSuccess }: LoginPanelProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorField, setErrorField] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    name: "email" | "password"
  ) => {
    const value = event.target.value;
    setErrorField("");
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorField("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const email = formData.email.trim();
      if (!email.includes("@")) {
        setErrorField("Veuillez saisir une adresse e-mail valide.");
        return;
      }
      if (formData.password.length < 4) {
        setErrorField("Le mot de passe doit contenir au moins 4 caractères.");
        return;
      }
      onLoginSuccess(email);
    }, 1000);
  };

  const handleGuestLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess("demo-user@componentspace.io");
    }, 800);
  };

  const formFields = {
    header: "Espace Créatif",
    subHeader: "Connectez-vous pour accéder à votre espace d'administration",
    fields: [
      {
        label: "Email",
        required: true,
        type: "email" as const,
        placeholder: "Ex: nom@exemple.com",
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          handleInputChange(event, "email"),
      },
      {
        label: "Password",
        required: true,
        type: "password" as const,
        placeholder: "Saisissez votre mot de passe",
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          handleInputChange(event, "password"),
      },
    ],
    submitButton: loading ? "Connexion en cours..." : "Se connecter",
    textVariantButton: "Mot de passe oublié ?",
    errorField: errorField,
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black/85 backdrop-blur-md">
      {/* Background click handler */}
      <motion.div
        className="absolute inset-0 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Main modal container */}
      <motion.div
        id="login-interactive-container"
        className="relative w-full h-full max-h-screen lg:max-h-[92vh] max-w-7xl lg:rounded-3xl bg-[#050508] border border-neutral-900 overflow-hidden flex flex-col lg:flex-row shadow-2xl z-10"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -15 }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
      >
        {/* Floating cross to close */}
        <button
          id="close-login-btn"
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-xl transition-all border border-neutral-800 bg-neutral-900/40 cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Interactive Side: Ripple & Tech Orbit Display */}
        <div className="hidden lg:flex flex-col justify-center items-center w-1/2 relative bg-[#06060c] border-r border-neutral-900 overflow-hidden">
          <Ripple mainCircleSize={110} />
          <TechOrbitDisplay iconsArray={iconsArray} text="Creative Hub" />

          {/* Core watermark design detail */}
          <div className="absolute bottom-6 left-8 font-mono text-[9px] text-neutral-500 tracking-widest uppercase">
            COMPOSANTS HAUTE PERFORMANCE • INTERACTION SPATIALE
          </div>
        </div>

        {/* Right Admin Form Side */}
        <div className="w-full lg:w-1/2 h-full flex flex-col justify-center items-center px-6 md:px-16 py-12 relative overflow-y-auto">
          <div className="w-full max-w-md space-y-8">
            <AuthTabs
              formFields={formFields}
              goTo={(e) => {
                e.preventDefault();
                setErrorField("La récupération automatique est désactivée. Utilisez le mode démo !");
              }}
              handleSubmit={handleFormSubmit}
            />

            {/* Simulated Demo Override Block */}
            <div className="space-y-4 pt-4 border-t border-neutral-900 max-w-sm mx-auto w-full">
              <BoxReveal boxColor="rgba(59, 130, 246, 0.5)" duration={0.3} width="100%">
                <button
                  id="guest-auth-bypass"
                  onClick={handleGuestLogin}
                  disabled={loading}
                  className="w-full h-11 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-neutral-300 font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-neutral-800 transition-all hover:border-neutral-700 cursor-pointer duration-200 active:scale-95 shadow-inner"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Accéder en mode Démo
                </button>
              </BoxReveal>
            </div>
          </div>

          {/* Form footer */}
          <div className="absolute bottom-6 font-mono text-[9px] text-neutral-500 tracking-widest uppercase text-center w-full left-0">
            ADMINISTRATION SÉCURISÉE RÉSIDENTE
          </div>
        </div>
      </motion.div>
    </div>
  );
}
