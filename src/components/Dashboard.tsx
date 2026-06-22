"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, 
  Trash2, 
  Compass, 
  Users, 
  Map, 
  MapPin, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  CheckCircle, 
  X, 
  CreditCard, 
  Phone, 
  Edit2, 
  Check, 
  Search, 
  Filter, 
  RefreshCw, 
  Clock, 
  Briefcase, 
  Layers, 
  ShieldCheck, 
  LogOut, 
  Sparkles,
  DollarSign,
  UserCheck,
  AlertCircle
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface DashboardProps {
  userEmail: string;
  onLogout: () => void;
  floatingPathsCount: number;
  setFloatingPathsCount: (val: number) => void;
  backgroundTitle: string;
  setBackgroundTitle: (val: string) => void;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
}

// Map Location Initial Demo Data
interface MapLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: "Actif" | "Inactif" | "Maintenance";
  region: string;
  load: number;
}

const INITIAL_LOCATIONS: MapLocation[] = [
  { id: "loc-1", name: "Serveur Principal Lomé I", lat: 6.1375, lng: 1.2125, status: "Actif", region: "Togo (Maritime)", load: 85 },
  { id: "loc-2", name: "Antenne Régionale Kara", lat: 9.5511, lng: 1.1861, status: "Actif", region: "Togo (Kara)", load: 45 },
  { id: "loc-3", name: "Relais Cotonou Hub", lat: 6.3654, lng: 2.4183, status: "Actif", region: "Bénin", load: 72 },
  { id: "loc-4", name: "Passerelle Abidjan Plateau", lat: 5.3600, lng: -4.0083, status: "Maintenance", region: "Côte d'Ivoire", load: 12 },
  { id: "loc-5", name: "Point de raccordement Paris", lat: 48.8566, lng: 2.3522, status: "Inactif", region: "France (Backup)", load: 0 },
];

// Accounting Weekly Transaction Demo Data
interface Transaction {
  id: string;
  week: string; // "Semaine 24", "Semaine 25", "Semaine 26"
  type: "income" | "expense";
  category: string;
  description: string;
  amount: number;
  date: string;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: "tx-1", week: "Semaine 26", type: "income", category: "Vente en ligne", description: "Paiement client via T-Money", amount: 45000, date: "2026-06-22" },
  { id: "tx-2", week: "Semaine 26", type: "expense", category: "Infrastructure", description: "Hébergement des serveurs Edge API", amount: 15000, date: "2026-06-21" },
  { id: "tx-3", week: "Semaine 25", type: "income", category: "Consulting", description: "Audit sécurité application mobile", amount: 120000, date: "2026-06-18" },
  { id: "tx-4", week: "Semaine 25", type: "expense", category: "Marketing", description: "Campagne publicitaire sur réseaux sociaux", amount: 30000, date: "2026-06-16" },
  { id: "tx-5", week: "Semaine 24", type: "income", category: "Abonnements", description: "Renouvellement pack créatif pro", amount: 85000, date: "2026-06-12" },
  { id: "tx-6", week: "Semaine 24", type: "expense", category: "Logistique", description: "Achat fournitures de bureau et café", amount: 8400, date: "2026-06-10" },
];

// Statistics monthly metrics structure
interface MonthlyMetric {
  month: string;
  revenue: number;
  expenses: number;
  users: number;
}

const MONTHLY_METRICS: MonthlyMetric[] = [
  { month: "Janvier", revenue: 240000, expenses: 95000, users: 180 },
  { month: "Février", revenue: 310000, expenses: 140000, users: 240 },
  { month: "Mars", revenue: 290000, expenses: 110000, users: 290 },
  { month: "Avril", revenue: 470000, expenses: 180000, users: 430 },
  { month: "Mai", revenue: 610000, expenses: 220000, users: 650 },
  { month: "Juin", revenue: 780000, expenses: 290000, users: 1100 },
];

// CRUD item structure (Page Liste)
interface ListItem {
  id: string;
  title: string;
  description: string;
  owner: string;
  validated: "approved" | "pending" | "rejected";
  priority: "haute" | "moyenne" | "basse";
  createdAt: string;
}

const INITIAL_LIST_ITEMS: ListItem[] = [
  { id: "item-1", title: "Mise à jour du protocole de sécurité", description: "Vérification des tokens d'accès sur l'API node backend.", owner: "Sarah Mandji", validated: "approved", priority: "haute", createdAt: "2026-06-21" },
  { id: "item-2", title: "Optimisation de l'affichage mobile", description: "Réglage des paddings des cartes interactives sur petits écrans.", owner: "Koffi Mensah", validated: "pending", priority: "moyenne", createdAt: "2026-06-22" },
  { id: "item-3", title: "Intégration du module de paiement Mix by YSS", description: "Assurer la communication SOAP entre le serveur applicatif et l'API Flooz.", owner: "Marc Yao", validated: "pending", priority: "haute", createdAt: "2026-06-22" },
  { id: "item-4", title: "Correction bugs de routage", description: "Redirection correcte en cas de déconnexion inattendue.", owner: "Aimé S.", validated: "approved", priority: "basse", createdAt: "2026-06-19" },
  { id: "item-5", title: "Traductions en langue locale", description: "Créer les fichiers de configuration de langue pour l'administration internationale.", owner: "Pauline A.", validated: "rejected", priority: "basse", createdAt: "2026-06-18" },
];

export function Dashboard({
  userEmail,
  onLogout,
  floatingPathsCount,
  setFloatingPathsCount,
  backgroundTitle,
  setBackgroundTitle,
  testimonials,
  setTestimonials
}: DashboardProps) {
  // Navigation tabs in modern light style
  const [activeTab, setActiveTab] = useState<
    "overview" | "validation-list" | "accounting" | "statistics" | "map" | "payment" | "testimonials"
  >("overview");

  const [showNotification, setShowNotification] = useState("");

  const triggerToast = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => {
      setShowNotification("");
    }, 3000);
  };

  // --- 1. TESTIMONIALS TAB STATES ---
  const [newQuote, setNewQuote] = useState("");
  const [newName, setNewName] = useState("");
  const [newDesignation, setNewDesignation] = useState("");

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuote || !newName || !newDesignation) {
      triggerToast("Veuillez remplir tous les champs !");
      return;
    }
    const randomAvatar = `https://images.unsplash.com/photo-${[
      "1544005313-94ddf0286df2",
      "1506794778202-cad84cf45f1d",
      "1494790108377-be9c29b29330",
      "1507003211169-0a1dd7228f2d"
    ][Math.floor(Math.random() * 4)]}?q=80&w=300`;

    setTestimonials((prev) => [
      ...prev,
      { quote: newQuote, name: newName, designation: newDesignation, src: randomAvatar }
    ]);
    setNewQuote("");
    setNewName("");
    setNewDesignation("");
    triggerToast("Évaluation ajoutée avec succès !");
  };

  const handleDeleteTestimonial = (index: number) => {
    if (testimonials.length <= 1) {
      triggerToast("Conservez au moins une évaluation pour l'affichage d'accueil.");
      return;
    }
    setTestimonials((prev) => prev.filter((_, i) => i !== index));
    triggerToast("Évaluation supprimée.");
  };

  // --- 2. INTERACTIVE MAP STATES & ACTIONS ---
  const [mapLocations, setMapLocations] = useState<MapLocation[]>(INITIAL_LOCATIONS);
  const [selectedLoc, setSelectedLoc] = useState<MapLocation | null>(INITIAL_LOCATIONS[0]);
  const [newLocName, setNewLocName] = useState("");
  const [newLocRegion, setNewLocRegion] = useState("Togo (Maritime)");
  const [newLocLat, setNewLocLat] = useState("6.15");
  const [newLocLng, setNewLocLng] = useState("1.20");

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocName) {
      triggerToast("Nom du relais obligatoire !");
      return;
    }
    const newLoc: MapLocation = {
      id: `loc-${Date.now()}`,
      name: newLocName,
      lat: parseFloat(newLocLat) || 6.13,
      lng: parseFloat(newLocLng) || 1.21,
      status: "Actif",
      region: newLocRegion,
      load: Math.floor(Math.random() * 50) + 30
    };
    setMapLocations((prev) => [newLoc, ...prev]);
    setSelectedLoc(newLoc);
    setNewLocName("");
    triggerToast(`Relais "${newLoc.name}" ajouté.`);
  };

  const deleteLocation = (id: string) => {
    setMapLocations((prev) => prev.filter((l) => l.id !== id));
    if (selectedLoc?.id === id) setSelectedLoc(null);
    triggerToast("Relais supprimé de la base.");
  };

  // --- 3. COMPTABILITÉ (WEEKLY ACCOUNTING) STATES ---
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [selectedWeek, setSelectedWeek] = useState<string>("all");
  const [txType, setTxType] = useState<"income" | "expense">("income");
  const [txCategory, setTxCategory] = useState("Vente en ligne");
  const [txDescription, setTxDescription] = useState("");
  const [txAmount, setTxAmount] = useState("");
  const [txWeekInput, setTxWeekInput] = useState("Semaine 26");

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txDescription || !txAmount) {
      triggerToast("Saisissez une description et un montant.");
      return;
    }
    const amountVal = parseFloat(txAmount);
    if (isNaN(amountVal) || amountVal <= 0) {
      triggerToast("Montant invalide.");
      return;
    }
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      week: txWeekInput,
      type: txType,
      category: txCategory,
      description: txDescription,
      amount: amountVal,
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions((prev) => [newTx, ...prev]);
    setTxDescription("");
    setTxAmount("");
    triggerToast("Enregistrement comptable ajouté avec succès !");
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    triggerToast("Opération supprimée.");
  };

  // Weekly Total calculus
  const filteredTransactions = selectedWeek === "all" 
    ? transactions 
    : transactions.filter((t) => t.week === selectedWeek);

  const totalIncomes = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, current) => sum + current.amount, 0);

  const totalExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, current) => sum + current.amount, 0);

  const netBalance = totalIncomes - totalExpenses;

  // --- 4. STATISTICS TAB (Monthly Revenue charts) ---
  const [activeStatMetric, setActiveStatMetric] = useState<"both" | "users">("both");
  const maxRevenue = Math.max(...MONTHLY_METRICS.map(m => m.revenue));

  // --- GOOGLE MAP SIMULATION STATES ---
  const [mapZoom, setMapZoom] = useState<number>(1.2);
  const [mapPanX, setMapPanX] = useState<number>(0);
  const [mapPanY, setMapPanY] = useState<number>(0);
  const [mapStyle, setMapStyle] = useState<"standard" | "satellite" | "terrain">("standard");
  const [mapTraffic, setMapTraffic] = useState<boolean>(true);
  const [mapSearchQuery, setMapSearchQuery] = useState("");
  const [routeSource, setRouteSource] = useState("loc-1");
  const [routeDest, setRouteDest] = useState("loc-2");
  const [showDirections, setShowDirections] = useState(true);

  // --- ANALYTICS DASHBOARD METRIC TOGGLE ---
  const [dashboardMetric, setDashboardMetric] = useState<"comparative" | "revenue" | "expenses" | "users">("comparative");
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  // --- 5. INTERACTIVE CRUD LIST (Page validation) ---
  const [listItems, setListItems] = useState<ListItem[]>(INITIAL_LIST_ITEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingItem, setEditingItem] = useState<ListItem | null>(null);

  // New Item States
  const [newItemTitle, setNewItemTitle] = useState("");
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemOwner, setNewItemOwner] = useState("");
  const [newItemPriority, setNewItemPriority] = useState<"haute" | "moyenne" | "basse">("moyenne");

  const handleCreateListItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle || !newItemOwner) {
      triggerToast("Titre et Responsable requis !");
      return;
    }
    const newItem: ListItem = {
      id: `item-${Date.now()}`,
      title: newItemTitle,
      description: newItemDesc || "Aucun détail complémentaire proposé.",
      owner: newItemOwner,
      validated: "pending",
      priority: newItemPriority,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setListItems((prev) => [newItem, ...prev]);
    setNewItemTitle("");
    setNewItemDesc("");
    setNewItemOwner("");
    triggerToast("Nouvel élément créé en attente de validation.");
  };

  const toggleValidateState = (id: string, state: "approved" | "pending" | "rejected") => {
    setListItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, validated: state } : item))
    );
    triggerToast("Statut de validation appliqué.");
  };

  const handleDeleteListItem = (id: string) => {
    setListItems((prev) => prev.filter((item) => item.id !== id));
    triggerToast("Élément supprimé avec succès.");
  };

  const handleSaveEditItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setListItems((prev) =>
      prev.map((item) => (item.id === editingItem.id ? editingItem : item))
    );
    setEditingItem(null);
    triggerToast("Élément modifié !");
  };

  // Filtered CRUD
  const filteredListItems = listItems.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.owner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- 6. ADVANCED PAYMENT SIMULATOR portal ---
  const [paymentMethod, setPaymentMethod] = useState<"card" | "mobile">("mobile");
  const [mobileProvider, setMobileProvider] = useState<"tmoney" | "flooz">("tmoney");
  const [paidAmount, setPaidAmount] = useState("12000"); // 12,000 F CFA
  const [payPhone, setPayPhone] = useState("");
  const [payCardName, setPayCardName] = useState("");
  const [payCardNumber, setPayCardNumber] = useState("");
  const [payCardExpiry, setPayCardExpiry] = useState("");
  const [payCardCVV, setPayCardCVV] = useState("");
  
  const [checkoutStatus, setCheckoutStatus] = useState<"idle" | "processing" | "success">("idle");
  const [receiptNumber, setReceiptNumber] = useState("");

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === "mobile") {
      if (!payPhone || payPhone.length < 8) {
        triggerToast("Veuillez saisir un numéro Mobile Money valide (ex: 90123456).");
        return;
      }
    } else {
      if (!payCardNumber || !payCardName) {
        triggerToast("Veuillez remplir les informations de carte bancaire.");
        return;
      }
    }

    setCheckoutStatus("processing");
    setTimeout(() => {
      setCheckoutStatus("success");
      const generatedReceipt = `YSS-MIX-${Math.floor(100000 + Math.random() * 900000)}`;
      setReceiptNumber(generatedReceipt);
      triggerToast("Paiement validé par la passerelle !");
    }, 2000);
  };

  return (
    <div id="dashboard-premium-light" className="min-h-screen bg-[#f3f4f6]" style={{ color: "#1e293b" }}>
      {/* Dynamic Notifications */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            className="fixed top-6 right-6 z-[120] bg-slate-900 text-white px-4 py-3.5 rounded-2xl shadow-xl border border-slate-850 text-xs font-mono flex items-center gap-2.5"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>{showNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern High-Contrast Light Header Bar */}
      <nav className="border-b border-[#e2e8f0] bg-[#ffffff] px-6 py-4 flex items-center justify-between sticky top-0 z-40 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 shadow-sm flex items-center justify-center">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-slate-900 flex items-center gap-2">
              Panneau d&apos;Administration
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                Mode Clair Actif
              </span>
            </h1>
            <p className="text-[11px] font-mono text-slate-500">Connecté: <span className="font-bold text-slate-700">{userEmail}</span></p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="h-9.5 px-4 rounded-xl border border-[#fee2e2] text-red-650 hover:bg-[#fef2f2] hover:text-red-700 text-xs font-semibold flex items-center gap-2 transition-all duration-200 cursor-pointer shadow-2xs"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Fermer la session</span>
        </button>
      </nav>

      {/* Main Structural Layout Grid */}
      <div className="max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8">
        
        {/* LIGHT SIDEBAR NAVIGATION */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="bg-white rounded-3xl border border-[#e5e7eb] p-5 space-y-6 shadow-xs">
            
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block px-2 mb-2">
                Espace Principal
              </span>

              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border ${
                  activeTab === "overview"
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 bg-transparent border-transparent hover:bg-slate-50"
                }`}
              >
                <Compass className="w-4 h-4 text-blue-500" />
                Tableau de bord
              </button>

              <button
                onClick={() => setActiveTab("validation-list")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border ${
                  activeTab === "validation-list"
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 bg-transparent border-transparent hover:bg-slate-50"
                }`}
              >
                <Clock className="w-4 h-4 text-emerald-500" />
                Liste de validation ({listItems.length})
              </button>
            </div>

            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block px-2 mb-2">
                Outils Métiers
              </span>

              <button
                onClick={() => setActiveTab("accounting")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border ${
                  activeTab === "accounting"
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 bg-transparent border-transparent hover:bg-slate-50"
                }`}
              >
                <Wallet className="w-4 h-4 text-indigo-500" />
                Comptabilité Hebdo
              </button>

              <button
                onClick={() => setActiveTab("statistics")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border ${
                  activeTab === "statistics"
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 bg-transparent border-transparent hover:bg-slate-50"
                }`}
              >
                <BarChart3 className="w-4 h-4 text-pink-500" />
                Statistiques & Flux
              </button>

              <button
                onClick={() => setActiveTab("map")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border ${
                  activeTab === "map"
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 bg-transparent border-transparent hover:bg-slate-50"
                }`}
              >
                <Map className="w-4 h-4 text-amber-500" />
                Carte interactive
              </button>

              <button
                onClick={() => setActiveTab("payment")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border ${
                  activeTab === "payment"
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 bg-transparent border-transparent hover:bg-slate-50"
                }`}
              >
                <CreditCard className="w-4 h-4 text-cyan-600" />
                Passerelle de Paiement
              </button>

              <button
                onClick={() => setActiveTab("testimonials")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-colors border ${
                  activeTab === "testimonials"
                    ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900 bg-transparent border-transparent hover:bg-slate-50"
                }`}
              >
                <Users className="w-4 h-4 text-amber-600" />
                Avis & Témoignages
              </button>
            </div>

            <div className="pt-4 border-t border-[#f1f5f9]">
              <div className="bg-[#f8fafc] rounded-2xl p-3 border border-[#f1f5f9] text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider block mb-1">
                  Arrière-plan Landing
                </span>
                <span className="text-xs font-mono font-semibold text-slate-700 block text-ellipsis overflow-hidden">
                  {backgroundTitle}
                </span>
                <input
                  type="text"
                  value={backgroundTitle}
                  onChange={(e) => setBackgroundTitle(e.target.value)}
                  className="w-full h-8 px-2 mt-2 bg-white border border-[#e2e8f0] rounded-lg text-[11px] focus:outline-hidden focus:border-blue-500 text-center"
                  placeholder="Modifier le titre d'accueil"
                />
              </div>
            </div>

          </div>
        </aside>

        {/* CONTENT ACTIVE VIEW */}
        <main className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            
            {/* OVERVIEW TABLEAU DE BORD (DASHBOARD ANALYTIQUE DE PREMIER ORDRE) */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Visual Banner - Tableau de bord analytique */}
                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 text-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-md">
                  <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none bg-[radial-gradient(circle_at_right,rgba(255,255,255,0.3),transparent_70%)]" />
                  <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-100 mb-3 backdrop-blur-md">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" /> TOUTE L&apos;ACTIVITÉ DU SAAS EN UN CLIN D&apos;ŒIL
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                      Dashboard Analytique & Performances
                    </h2>
                    <p className="text-xs text-indigo-100/90 leading-relaxed font-normal mt-2">
                      Suivez les indicateurs clés de performance par mois sous forme de graphiques en barres dynamiques. 
                      Supervisez les rentrées comptables, traitez les validations collaboratives et pilotez vos passerelles de paiement.
                    </p>
                  </div>
                </div>

                {/* Analytical Filter & Dynamic Bar Chart Interface */}
                <Card className="p-6 bg-white border border-[#e5e7eb] rounded-3xl shadow-xs">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 text-blue-600" /> Analyse des Graphiques de Flux Mensuels
                      </h3>
                      <p className="text-xs text-slate-500 font-normal">Survolez les colonnes pour auditer les chiffres d&apos;activité consolidés.</p>
                    </div>

                    {/* Metric Selectors (Bar selector) */}
                    <div className="flex flex-wrap gap-1.5 bg-slate-50 p-1 rounded-xl border border-slate-100">
                      {(["comparative", "revenue", "expenses", "users"] as const).map((metric) => (
                        <button
                          key={metric}
                          onClick={() => setDashboardMetric(metric)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all uppercase cursor-pointer ${
                            dashboardMetric === metric
                              ? "bg-slate-900 text-white shadow-3xs"
                              : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                          }`}
                        >
                          {metric === "comparative" ? "Comparatif 🔥" :
                           metric === "revenue" ? "Revenus 💰" :
                           metric === "expenses" ? "Dépenses 📉" : "Utilisateurs 👥"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Modern High-Fidelity Custom SVG Bar Chart Container */}
                  <div className="relative min-h-[300px] bg-slate-50/50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between">
                    
                    {/* Y-Axis Guidlines watermark */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none opacity-20">
                      <div className="h-px bg-slate-400 w-full border-t border-dashed" />
                      <div className="h-px bg-slate-400 w-full border-t border-dashed" />
                      <div className="h-px bg-slate-400 w-full border-t border-dashed" />
                      <div className="h-px bg-slate-400 w-full border-t border-dashed" />
                      <div className="h-px bg-slate-400 w-full" />
                    </div>

                    {/* The Chart View */}
                    <div className="relative z-10 grid grid-cols-6 gap-3 md:gap-6 items-end h-[220px] pt-4 border-b border-slate-200">
                      {MONTHLY_METRICS.map((metric, idx) => {
                        // Max computation bound
                        const maxVal = dashboardMetric === "users" 
                          ? Math.max(...MONTHLY_METRICS.map(m => m.users))
                          : Math.max(...MONTHLY_METRICS.map(m => Math.max(m.revenue, m.expenses)));
                        
                        const revH = (metric.revenue / maxVal) * 100;
                        const expH = (metric.expenses / maxVal) * 100;
                        const usrH = (metric.users / maxVal) * 100;

                        const isHovered = hoveredBarIndex === idx;

                        return (
                          <div 
                            key={metric.month} 
                            className="flex flex-col items-center justify-end h-full relative group cursor-pointer"
                            onMouseEnter={() => setHoveredBarIndex(idx)}
                            onMouseLeave={() => setHoveredBarIndex(null)}
                          >
                            {/* SVG Column Plotter based on metric */}
                            <div className="w-full flex justify-center items-end gap-1.5 h-full">
                              
                              {/* COMPARATIVE VIEW: SIDE-BY-SIDE BARS */}
                              {dashboardMetric === "comparative" && (
                                <>
                                  <motion.div 
                                    className="w-3.5 sm:w-6 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg shadow-3xs"
                                    style={{ height: `${revH}%` }}
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                                  />
                                  <motion.div 
                                    className="w-3.5 sm:w-6 bg-gradient-to-t from-red-600 to-red-400 rounded-t-lg shadow-3xs"
                                    style={{ height: `${expH}%` }}
                                    initial={{ scaleY: 0 }}
                                    animate={{ scaleY: 1 }}
                                    transition={{ duration: 0.5, delay: idx * 0.05 + 0.1 }}
                                  />
                                </>
                              )}

                              {/* REVENUE ONLY VIEW */}
                              {dashboardMetric === "revenue" && (
                                <motion.div 
                                  className="w-6 sm:w-10 bg-gradient-to-t from-emerald-600 via-emerald-500 to-teal-400 rounded-t-lg shadow-2xs relative overflow-hidden"
                                  style={{ height: `${revH}%` }}
                                  initial={{ scaleY: 0 }}
                                  animate={{ scaleY: 1 }}
                                >
                                  <div className="absolute inset-0 bg-white/10 [background:linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.15)_50%,transparent_75%)] bg-[size:250%_250%] animate-pulse" />
                                </motion.div>
                              )}

                              {/* EXPENSES ONLY VIEW */}
                              {dashboardMetric === "expenses" && (
                                <motion.div 
                                  className="w-6 sm:w-10 bg-gradient-to-t from-red-600 via-red-50 to-orange-450 rounded-t-lg shadow-2xs"
                                  style={{ height: `${expH}%` }}
                                  initial={{ scaleY: 0 }}
                                  animate={{ scaleY: 1 }}
                                />
                              )}

                              {/* USERS ONLY VIEW */}
                              {dashboardMetric === "users" && (
                                <motion.div 
                                  className="w-6 sm:w-10 bg-gradient-to-t from-indigo-700 via-indigo-505 to-blue-400 rounded-t-lg shadow-2xs"
                                  style={{ height: `${usrH}%` }}
                                  initial={{ scaleY: 0 }}
                                  animate={{ scaleY: 1 }}
                                />
                              )}

                            </div>

                            {/* Label of month */}
                            <span className="text-[10px] sm:text-xs font-mono font-bold text-slate-500 uppercase mt-2 block tracking-tight">
                              {metric.month.substring(0, 4)}.
                            </span>

                            {/* HOVER TOOLTIP POPOVER CARD */}
                            <AnimatePresence>
                              {isHovered && (
                                <motion.div
                                  className="absolute bottom-full mb-3 z-30 bg-slate-900 text-white rounded-2xl p-3.5 shadow-xl border border-slate-800 text-left min-w-[170px] pointer-events-none"
                                  initial={{ opacity: 0, scale: 0.95, y: 5 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.95, y: 5 }}
                                >
                                  <span className="text-[10px] font-mono text-indigo-300 font-bold block mb-1.5 border-b border-indigo-900 pb-1 uppercase">
                                    {metric.month} 2026
                                  </span>
                                  <div className="space-y-1 font-mono text-[10px]">
                                    <div className="flex justify-between gap-4">
                                      <span className="text-emerald-400">Revenus:</span>
                                      <span className="font-bold">{metric.revenue.toLocaleString()} F</span>
                                    </div>
                                    <div className="flex justify-between gap-4">
                                      <span className="text-red-400 font-medium">Dépenses:</span>
                                      <span className="font-bold">{metric.expenses.toLocaleString()} F</span>
                                    </div>
                                    <div className="flex justify-between gap-4 border-t border-slate-800 pt-1">
                                      <span className="text-amber-300 font-medium">Solde Net:</span>
                                      <span className="font-bold text-white">{(metric.revenue - metric.expenses).toLocaleString()} F</span>
                                    </div>
                                    <div className="flex justify-between gap-4 text-blue-300 pt-1">
                                      <span>Membres SaaS:</span>
                                      <span className="font-bold">{metric.users} p.</span>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer Details of Dynamic Chart */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 text-[10px] text-slate-450 font-mono tracking-wide">
                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
                          <span>Revenus Consolidés</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-sm bg-red-500 inline-block" />
                          <span>Dépenses d&apos;Exploitation</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />
                          <span>Membres SaaS actifs</span>
                        </div>
                      </div>
                      <div className="text-slate-500 font-bold uppercase">Mise à jour: Temps réel (Simulation locale)</div>
                    </div>
                  </div>
                </Card>

                {/* KPI Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="p-5 bg-white border border-[#e5e7eb] rounded-2xl shadow-3xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Total Recettes</span>
                      <span className="p-1 px-1.5 rounded-full bg-emerald-50 text-emerald-600 text-[9px] font-mono font-bold">+18.5%</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-mono text-slate-900">780 000 F CFA</h3>
                      <p className="text-[9px] text-slate-400 mt-0.5">Pour l&apos;exercice de Juin en cours</p>
                    </div>
                  </Card>

                  <Card className="p-5 bg-white border border-[#e5e7eb] rounded-2xl shadow-3xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Volumétrie Transactions</span>
                      <span className="p-1 px-1.5 rounded-full bg-blue-50 text-blue-600 text-[9px] font-mono font-bold">+6 active</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-mono text-slate-900">{transactions.length} Écritures</h3>
                      <p className="text-[9px] text-slate-400 mt-0.5">Consignées dans la comptabilité</p>
                    </div>
                  </Card>

                  <Card className="p-5 bg-white border border-[#e5e7eb] rounded-2xl shadow-3xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Tâches Collaboratives</span>
                      <span className="p-1 px-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[9px] font-mono font-bold">
                        {listItems.filter(i => i.validated === "pending").length} Restantes
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-mono text-slate-900">{listItems.length} Enregistrées</h3>
                      <p className="text-[9px] text-slate-400 mt-0.5">Disponibles dans l&apos;onglet Liste</p>
                    </div>
                  </Card>

                  <Card className="p-5 bg-white border border-[#e5e7eb] rounded-2xl shadow-3xs flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Relais Réseau Actifs</span>
                      <span className="p-1 px-1.5 rounded-full bg-amber-50 text-amber-600 text-[9px] font-mono font-bold">Stable</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-mono text-slate-900">
                        {mapLocations.filter(l => l.status === "Actif").length} / {mapLocations.length} Hubs
                      </h3>
                      <p className="text-[9px] text-slate-400 mt-0.5">Cartographiés sur Google Map interactif</p>
                    </div>
                  </Card>
                </div>

                {/* Quick Shortcuts */}
                <Card className="p-6 bg-white border border-[#e2e8f0] rounded-3xl shadow-xs">
                  <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500 block" /> OUTILS D&apos;ACTIONS DIRECTS
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button 
                      onClick={() => setActiveTab("validation-list")}
                      className="p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-[#e2e8f0] text-left transition-all active:scale-98 cursor-pointer"
                    >
                      <h4 className="text-xs font-bold text-slate-900 flex items-center justify-between">
                        <span>Traiter les validations</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 text-blue-500" />
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1">Approuvez, modifiez ou rejetez les demandes de votre équipe.</p>
                    </button>

                    <button 
                      onClick={() => setActiveTab("payment")}
                      className="p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-[#e2e8f0] text-left transition-all active:scale-98 cursor-pointer"
                    >
                      <h4 className="text-xs font-bold text-slate-900 flex items-center justify-between">
                        <span>Prendre un paiement</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 text-blue-500" />
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1">Simulez la passerelle Mix by YSS, Flooz ou cartes bancaires.</p>
                    </button>

                    <button 
                      onClick={() => setActiveTab("map")}
                      className="p-4 rounded-2xl bg-blue-50 hover:bg-blue-100/80 border border-blue-150 text-left transition-all active:scale-98 cursor-pointer"
                    >
                      <h4 className="text-xs font-bold text-blue-900 flex items-center justify-between">
                        <span>Voir Google Map Graphique</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 text-blue-600" />
                      </h4>
                      <p className="text-[11px] text-blue-700 mt-1">Consultez et manipulez la carte de réseau Togo/Cluster.</p>
                    </button>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* VALIDATION CRUD LIST TAB */}
            {activeTab === "validation-list" && (
              <motion.div
                key="validation"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Form to add item */}
                <Card className="p-6 bg-white border-[#e5e7eb] rounded-3xl shadow-xs">
                  <div className="mb-4">
                    <h3 className="text-sm font-bold text-slate-900">Enregistrer un nouvel élément d&apos;activité</h3>
                    <p className="text-xs text-slate-500">Ajoutez des tâches ou processus pour les valider, modifier ou supprimer en direct.</p>
                  </div>

                  <form onSubmit={handleCreateListItem} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5 col-span-1 md:col-span-2">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Titre de l&apos;élément</label>
                      <input
                        type="text"
                        required
                        value={newItemTitle || ""}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        placeholder="Ex: Valider le rapport financier de Juin"
                        className="w-full h-10 px-3 bg-slate-55 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Responsable affecté</label>
                      <input
                        type="text"
                        required
                        value={newItemOwner || ""}
                        onChange={(e) => setNewItemOwner(e.target.value)}
                        placeholder="Ex: Sarah Mandji"
                        className="w-full h-10 px-3 bg-slate-55 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-1.5 col-span-1 md:col-span-2">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Brève description</label>
                      <input
                        type="text"
                        value={newItemDesc || ""}
                        onChange={(e) => setNewItemDesc(e.target.value)}
                        placeholder="Décrivez brièvement le contexte ou l'attente..."
                        className="w-full h-10 px-3 bg-slate-55 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Priorité</label>
                      <div className="flex gap-1.5">
                        {(["haute", "moyenne", "basse"] as const).map((pri) => (
                          <button
                            key={pri}
                            type="button"
                            onClick={() => setNewItemPriority(pri)}
                            className={`flex-1 h-10 text-[10px] font-mono font-bold rounded-xl border capitalize ${
                              newItemPriority === pri
                                ? "bg-slate-900 border-slate-900 text-white"
                                : "bg-white border-[#e2e8f0] text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            {pri}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-1 md:col-span-3 flex justify-end pt-2">
                      <button
                        type="submit"
                        className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-4 h-4" />
                        Ajouter l&apos;élément à la table
                      </button>
                    </div>
                  </form>
                </Card>

                {/* Main List Management Table */}
                <Card className="bg-white border-[#e5e7eb] rounded-3xl shadow-xs overflow-hidden">
                  <div className="p-6 border-b border-[#f1f5f9] flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Éléments enregistrés ({filteredListItems.length})</h4>
                      <p className="text-xs text-slate-500">Autorisez (approuver), refusez ou modifiez les attributs directement.</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Rechercher..."
                          className="h-9.5 pl-9 pr-4 bg-slate-50 border border-[#e2e8f0] rounded-xl text-xs w-56 focus:outline-hidden focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#f8fafc] border-b border-[#e2e8f0] text-[10px] font-bold font-mono text-slate-400 uppercase">
                          <th className="py-3.5 px-6">Titre & Détails</th>
                          <th className="py-3.5 px-4">Responsable</th>
                          <th className="py-3.5 px-4">Priorité</th>
                          <th className="py-3.5 px-4">Statut Validation</th>
                          <th className="py-3.5 px-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f1f5f9]">
                        {filteredListItems.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-6 max-w-xs">
                              <span className="text-xs font-bold text-slate-900 block">{item.title}</span>
                              <span className="text-[11px] text-slate-500 block leading-relaxed mt-0.5">{item.description}</span>
                              <span className="text-[9px] font-mono text-slate-400 block mt-1">Créé le {item.createdAt}</span>
                            </td>
                            <td className="py-4 px-4 text-xs font-medium text-slate-700">
                              {item.owner}
                            </td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase tracking-wider ${
                                item.priority === "haute" ? "bg-red-50 text-red-650 border border-red-100" :
                                item.priority === "moyenne" ? "bg-amber-50 text-amber-650 border border-amber-100" :
                                "bg-slate-50 text-slate-650 border border-slate-100"
                              }`}>
                                {item.priority}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <button
                                  onClick={() => toggleValidateState(item.id, "approved")}
                                  className={`px-2 py-1.5 rounded-lg text-[10px] font-mono font-semibold flex items-center gap-1 transition-all border ${
                                    item.validated === "approved"
                                      ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                      : "bg-transparent text-slate-400 border-transparent hover:text-emerald-600 hover:bg-emerald-50"
                                  }`}
                                >
                                  <Check className="w-3 h-3" /> Approved
                                </button>

                                <button
                                  onClick={() => toggleValidateState(item.id, "rejected")}
                                  className={`px-2 py-1.5 rounded-lg text-[10px] font-mono font-semibold flex items-center gap-1 transition-all border ${
                                    item.validated === "rejected"
                                      ? "bg-red-50 text-red-700 border-red-350"
                                      : "bg-transparent text-slate-400 border-transparent hover:text-red-600 hover:bg-red-50"
                                  }`}
                                >
                                  <X className="w-3 h-3" /> Rejected
                                </button>

                                {item.validated === "pending" && (
                                  <span className="text-[9px] font-mono bg-[#fef3c7] text-[#d97706] px-1.5 py-0.5 rounded-md border border-[#fde68a]">
                                    Attente
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-4 px-6 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => setEditingItem(item)}
                                  className="p-1.5 rounded bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-650 transition-all cursor-pointer"
                                  title="Modifier"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteListItem(item.id)}
                                  className="p-1.5 rounded bg-red-50 hover:bg-red-100 text-red-600 transition-all cursor-pointer"
                                  title="Supprimer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}

                        {filteredListItems.length === 0 && (
                          <tr>
                            <td colSpan={5} className="py-12 text-center">
                              <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                              <p className="text-xs font-mono text-slate-400 uppercase">Aucun élément trouvé pour votre recherche</p>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </Card>

                {/* EDITING ITEM POPUP DIALOG MODAL */}
                <AnimatePresence>
                  {editingItem && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-xs">
                      <motion.div
                        className="bg-white rounded-3xl p-6 border border-[#e5e7eb] max-w-md w-full mx-4 shadow-2xl relative"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                      >
                        <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-1.5">
                          <Edit2 className="w-4 h-4 text-blue-500" /> Modifier l&apos;élément d&apos;activité
                        </h3>

                        <form onSubmit={handleSaveEditItem} className="space-y-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Titre</label>
                            <input
                              type="text"
                              required
                              value={editingItem.title}
                              onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                              className="w-full h-10 px-3 bg-slate-50 border border-[#e2e8f0] rounded-xl text-xs"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Description</label>
                            <textarea
                              value={editingItem.description}
                              onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                              className="w-full p-2.5 h-20 bg-slate-50 border border-[#e2e8f0] rounded-xl text-xs resize-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Responsable</label>
                              <input
                                type="text"
                                required
                                value={editingItem.owner}
                                onChange={(e) => setEditingItem({ ...editingItem, owner: e.target.value })}
                                className="w-full h-10 px-3 bg-slate-5 ruling-[#e2e8f0] border rounded-xl text-xs"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Priorité</label>
                              <select
                                value={editingItem.priority}
                                onChange={(e) => setEditingItem({ ...editingItem, priority: e.target.value as any })}
                                className="w-full h-10 px-2 bg-slate-50 border border-[#e2e8f0] rounded-xl text-xs"
                              >
                                <option value="haute">haute</option>
                                <option value="moyenne">moyenne</option>
                                <option value="basse">basse</option>
                              </select>
                            </div>
                          </div>

                          <div className="flex gap-2.5 justify-end pt-2">
                            <button
                              type="button"
                              onClick={() => setEditingItem(null)}
                              className="h-10 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs rounded-xl cursor-pointer"
                            >
                              Annuler
                            </button>
                            <button
                              type="submit"
                              className="h-10 px-5 bg-blue-650 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl cursor-pointer"
                            >
                              Sauvegarder les modifications
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* WEEKLY ACCOUNTING (COMPTABILITÉ PAR SEMAINE) */}
            {activeTab === "accounting" && (
              <motion.div
                key="accounting"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Addition Form */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  <Card className="p-6 bg-white border-[#e5e7eb] rounded-3xl shadow-xs lg:col-span-1 h-fit">
                    <div className="mb-4">
                      <h3 className="text-sm font-bold text-slate-900">Nouvelle Saisie Comptable</h3>
                      <p className="text-xs text-slate-500 font-normal">Consignez une rentrée financière ou un règlement fournisseur.</p>
                    </div>

                    <form onSubmit={handleAddTransaction} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Type de transaction</label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setTxType("income")}
                            className={`flex-1 h-9.5 text-xs font-semibold rounded-xl border flex items-center justify-center gap-1.5 ${
                              txType === "income"
                                ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                                : "bg-white border-[#e2e8f0] text-slate-600"
                            }`}
                          >
                            <TrendingUp className="w-3.5 h-3.5" /> Entrée (Gain)
                          </button>
                          <button
                            type="button"
                            onClick={() => setTxType("expense")}
                            className={`flex-1 h-9.5 text-xs font-semibold rounded-xl border flex items-center justify-center gap-1.5 ${
                              txType === "expense"
                                ? "bg-red-50 text-red-700 border-red-200"
                                : "bg-white border-[#e2e8f0] text-slate-600"
                            }`}
                          >
                            <TrendingDown className="w-3.5 h-3.5" /> Dépense (Sortie)
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Semaine</label>
                          <select
                            value={txWeekInput}
                            onChange={(e) => setTxWeekInput(e.target.value)}
                            className="w-full h-10 px-2 bg-slate-5 border border-[#e2e8f0] rounded-xl text-xs"
                          >
                            <option value="Semaine 26">Semaine 26</option>
                            <option value="Semaine 25">Semaine 25</option>
                            <option value="Semaine 24">Semaine 24</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Catégorie d&apos;action</label>
                          <select
                            value={txCategory}
                            onChange={(e) => setTxCategory(e.target.value)}
                            className="w-full h-10 px-2 bg-slate-5 border border-[#e2e8f0] rounded-xl text-xs"
                          >
                            <option value="Vente en ligne">Vente en ligne</option>
                            <option value="Consulting">Consulting</option>
                            <option value="Abonnements">Abonnements</option>
                            <option value="Infrastructure">Infrastructure</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Logistique">Logistique</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Libellé description</label>
                        <input
                          type="text"
                          required
                          value={txDescription}
                          onChange={(e) => setTxDescription(e.target.value)}
                          placeholder="Ex: Facture serveur AWS ou TMoney reçu"
                          className="w-full h-10 px-3 bg-slate-5 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Montant global (F CFA)</label>
                        <input
                          type="number"
                          required
                          value={txAmount}
                          onChange={(e) => setTxAmount(e.target.value)}
                          placeholder="Montant en FCFA"
                          className="w-full h-10 px-3 bg-slate-5 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500 font-mono font-bold"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full h-10 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer shadow-2xs"
                      >
                        Enregistrer l&apos;écriture
                      </button>
                    </form>
                  </Card>

                  {/* Accounting Table Display with Totals */}
                  <div className="lg:col-span-2 space-y-4">
                    
                    {/* Weekly Filter Filter */}
                    <Card className="p-4 bg-white border-[#e5e7eb] rounded-2xl shadow-2xs flex items-center justify-between gap-4">
                      <div className="flex items-center gap-1.5">
                        <Filter className="w-4 h-4 text-slate-400" />
                        <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">Filtrer par semaine</span>
                      </div>
                      <div className="flex gap-1">
                        {["all", "Semaine 26", "Semaine 25", "Semaine 24"].map((wk) => (
                          <button
                            key={wk}
                            onClick={() => setSelectedWeek(wk)}
                            className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all border ${
                              selectedWeek === wk
                                ? "bg-blue-600 text-white border-blue-600 shadow-3xs"
                                : "bg-transparent text-slate-500 border-transparent hover:text-slate-800 hover:bg-slate-105"
                            }`}
                          >
                            {wk === "all" ? "Toutes" : wk}
                          </button>
                        ))}
                      </div>
                    </Card>

                    {/* Balance Sheet Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col justify-between">
                        <span className="text-[9px] font-bold font-mono text-emerald-600 uppercase">Total Revenus</span>
                        <h4 className="text-xl font-bold text-emerald-800 font-mono mt-1">{totalIncomes.toLocaleString()} F</h4>
                      </div>

                      <div className="p-4 rounded-2xl bg-red-50 border border-red-100 flex flex-col justify-between">
                        <span className="text-[9px] font-bold font-mono text-red-650 uppercase">Total Dépenses</span>
                        <h4 className="text-xl font-bold text-red-800 font-mono mt-1">{totalExpenses.toLocaleString()} F</h4>
                      </div>

                      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 flex flex-col justify-between">
                        <span className="text-[9px] font-bold font-mono text-blue-600 uppercase">Solde Net</span>
                        <h4 className={`text-xl font-bold font-mono mt-1 ${netBalance >= 0 ? "text-emerald-800" : "text-red-800"}`}>
                          {netBalance >= 0 ? "+" : ""}{netBalance.toLocaleString()} F
                        </h4>
                      </div>
                    </div>

                    {/* Transactions list */}
                    <Card className="bg-white border-[#e5e7eb] rounded-3xl shadow-xs overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="bg-[#f8fafc] border-b border-[#e2e8f0] text-[10px] font-bold font-mono text-slate-400 uppercase">
                              <th className="py-3 px-4">Semaine</th>
                              <th className="py-3 px-4">Catégorie</th>
                              <th className="py-3 px-4">Description / Date</th>
                              <th className="py-3 px-4 text-right">Montant</th>
                              <th className="py-3 px-4 text-center">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#f1f5f9]">
                            {filteredTransactions.map((tx) => (
                              <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-3.5 px-4 text-xs font-mono font-bold text-slate-500">
                                  {tx.week}
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="text-xs font-medium text-slate-800 block">{tx.category}</span>
                                </td>
                                <td className="py-3.5 px-4 max-w-xs">
                                  <span className="text-xs text-slate-700 block line-clamp-1">{tx.description}</span>
                                  <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{tx.date}</span>
                                </td>
                                <td className="py-3.5 px-4 text-right text-xs font-mono font-bold">
                                  <span className={tx.type === "income" ? "text-emerald-600" : "text-red-650"}>
                                    {tx.type === "income" ? "+" : "-"}{tx.amount.toLocaleString()} F
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-center">
                                  <button
                                    onClick={() => deleteTransaction(tx.id)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer inline-block"
                                    title="Supprimer la ligne"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}

                            {filteredTransactions.length === 0 && (
                              <tr>
                                <td colSpan={5} className="py-10 text-center text-slate-400 font-mono text-xs">
                                  Aucun enregistrement sur cette période
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </Card>

                  </div>
                </div>
              </motion.div>
            )}

            {/* MONTHLY STATISTICS TAB */}
            {activeTab === "statistics" && (
              <motion.div
                key="statistics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Stats filter view toggle */}
                <Card className="p-4 bg-white border-[#e5e7eb] rounded-3xl shadow-xs flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-bold font-mono text-slate-400 uppercase">Visualisation des Graphiques de flux</h3>
                    <p className="text-[11px] text-slate-500">Statistiques financières comparatives par mois.</p>
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => setActiveStatMetric("both")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all border ${
                        activeStatMetric === "both"
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-transparent text-slate-500 border-transparent hover:bg-slate-50"
                      }`}
                    >
                      Bilan Revenus vs Dépenses (F CFA)
                    </button>
                    <button
                      onClick={() => setActiveStatMetric("users")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all border ${
                        activeStatMetric === "users"
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-transparent text-slate-550 border-transparent hover:bg-slate-50"
                      }`}
                    >
                      Utilisateurs Actifs
                    </button>
                  </div>
                </Card>

                {/* GRAPHIC ACCORDION CONTAINER */}
                {activeStatMetric === "both" ? (
                  <Card className="p-6 bg-white border-[#e2e8f0] rounded-3xl shadow-xs">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs font-bold font-mono text-slate-900 uppercase">Revenus (Vert) face aux Dépenses (Rouge)</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-50 px-2.5 py-1 rounded border">Simulé par mois</span>
                    </div>

                    <div className="space-y-5">
                      {MONTHLY_METRICS.map((metric) => {
                        const revenuePct = (metric.revenue / maxRevenue) * 100;
                        const expensesPct = (metric.expenses / maxRevenue) * 100;

                        return (
                          <div key={metric.month} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                            <div className="md:col-span-2 text-xs font-bold text-slate-800">
                              {metric.month}
                            </div>
                            <div className="md:col-span-8 space-y-1.5">
                              {/* Revenu stream */}
                              <div className="relative h-4 bg-slate-50 rounded-full overflow-hidden">
                                <motion.div
                                  className="absolute top-0 bottom-0 left-0 bg-emerald-500 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${revenuePct}%` }}
                                  transition={{ duration: 0.8, ease: "easeOut" }}
                                />
                                <span className="absolute right-2.5 top-0.5 text-[9px] font-bold font-mono text-slate-700">
                                  {metric.revenue.toLocaleString()} F
                                </span>
                              </div>

                              {/* Depense stream */}
                              <div className="relative h-4 bg-slate-50 rounded-full overflow-hidden">
                                <motion.div
                                  className="absolute top-0 bottom-0 left-0 bg-red-400 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${expensesPct}%` }}
                                  transition={{ duration: 0.8, ease: "easeOut" }}
                                />
                                <span className="absolute right-2.5 top-0.5 text-[9px] font-bold font-mono text-slate-700">
                                  {metric.expenses.toLocaleString()} F
                                </span>
                              </div>
                            </div>
                            <div className="md:col-span-2 text-right text-[11px] font-mono text-slate-500 font-semibold">
                              Solde: <span className="text-emerald-600">+{ (metric.revenue - metric.expenses).toLocaleString() } F</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                ) : (
                  <Card className="p-6 bg-white border-[#e2e8f0] rounded-3xl shadow-xs">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-blue-500" />
                        <span className="text-xs font-bold font-mono text-slate-900 uppercase">Utilisateurs actifs par mois (Progression SaaS)</span>
                      </div>
                      <span className="text-[10px] font-mono text-blue-500 bg-blue-50 px-2 py-0.5 rounded">Croissance active</span>
                    </div>

                    <div className="space-y-6">
                      {MONTHLY_METRICS.map((metric) => {
                        const maxUsers = Math.max(...MONTHLY_METRICS.map(m => m.users));
                        const targetPct = (metric.users / maxUsers) * 100;

                        return (
                          <div key={metric.month} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                            <div className="md:col-span-2 text-xs font-bold text-slate-800">
                              {metric.month}
                            </div>
                            <div className="md:col-span-10">
                              <div className="relative h-6 bg-slate-50 rounded-full overflow-hidden flex items-center">
                                <motion.div
                                  className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${targetPct}%` }}
                                  transition={{ duration: 0.8 }}
                                />
                                <span className="relative z-10 pl-3 text-[10px] font-bold text-white font-mono">
                                  {metric.users} membres
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                )}
              </motion.div>
            )}

            {/* INTERACTIVE COORDINATES/MAP TAB (GOOGLE MAP STYLE HIGH-FIDELITY SIMULATOR) */}
            {activeTab === "map" && (
              <motion.div
                key="map"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Embedded Header Info */}
                <div className="bg-white border border-[#e2e8f0] p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-blue-600 animate-spin-slow animate-pulse" /> Console de Cartographie Réseau - Google Maps API Simulator
                    </h3>
                    <p className="text-xs text-slate-500 font-normal">Supervisez la liaison de vos infrastructures et configurez des itinéraires de transit de paquets en temps réel.</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setMapZoom(1.2);
                        setMapPanX(0);
                        setMapPanY(0);
                        triggerToast("Position réinitialisée.");
                      }}
                      className="px-3 py-1.5 h-9 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer"
                    >
                      Recentrer la carte
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left panel control form & GPS routes */}
                  <div className="lg:col-span-4 space-y-4">
                    
                    {/* Map Search input bar */}
                    <Card className="p-4 bg-white border border-[#e5e7eb] rounded-2xl shadow-xs">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-2">Rechercher une adresse / un hub</span>
                      <div className="relative">
                        <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          value={mapSearchQuery}
                          onChange={(e) => {
                            setMapSearchQuery(e.target.value);
                            // Auto highlight if matched
                            const found = mapLocations.find(l => l.name.toLowerCase().includes(e.target.value.toLowerCase()));
                            if (found) {
                              setSelectedLoc(found);
                            }
                          }}
                          placeholder="Ex: Lomé, Kara, Cotonou..."
                          className="w-full h-9.5 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900"
                        />
                      </div>
                      
                      {mapSearchQuery && (
                        <div className="mt-2 space-y-1 bg-slate-50 border rounded-xl p-2 max-h-[110px] overflow-y-auto">
                          {mapLocations
                            .filter(l => l.name.toLowerCase().includes(mapSearchQuery.toLowerCase()))
                            .map(l => (
                              <button
                                key={l.id}
                                onClick={() => {
                                  setSelectedLoc(l);
                                  setMapSearchQuery("");
                                  triggerToast(`Hub focalisé: ${l.name}`);
                                }}
                                className="w-full text-left text-[11px] hover:bg-white p-1.5 rounded-lg border border-transparent hover:border-slate-150 transition-all font-medium block text-slate-800"
                              >
                                🎯 {l.name} ({l.region})
                              </button>
                            ))}
                        </div>
                      )}
                    </Card>

                    {/* GPS Itinerary Routing Panel */}
                    <Card className="p-5 bg-white border border-[#e5e7eb] rounded-2xl shadow-xs">
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Itinéraires & Inter-connectivité</span>
                        <button 
                          onClick={() => setShowDirections(!showDirections)}
                          className="text-[10px] font-mono font-bold text-blue-600 hover:underline cursor-pointer"
                        >
                          {showDirections ? "Masquer détails" : "Afficher détails"}
                        </button>
                      </div>

                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[9px] font-mono font-bold text-slate-450 uppercase block mb-1">Point de départ A</label>
                            <select
                              value={routeSource}
                              onChange={(e) => setRouteSource(e.target.value)}
                              className="w-full h-9 px-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium"
                            >
                              {mapLocations.map(l => (
                                <option key={l.id} value={l.id}>{l.name.substring(0, 18)}...</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[9px] font-mono font-bold text-slate-450 uppercase block mb-1">Destination B</label>
                            <select
                              value={routeDest}
                              onChange={(e) => setRouteDest(e.target.value)}
                              className="w-full h-9 px-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium"
                            >
                              {mapLocations.map(l => (
                                <option key={l.id} value={l.id}>{l.name.substring(0, 18)}...</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Directions step information */}
                        {showDirections && (
                          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-[10px] text-slate-600 space-y-2">
                            <div className="flex items-center justify-between border-b pb-1.5 mb-1 text-slate-800">
                              <span className="font-bold">ROUTE PAQUETS SIMULÉE</span>
                              <span className="text-blue-600 font-bold">Liaison stable</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Distance réseau :</span>
                              <span className="text-slate-900 font-bold">~385 km</span>
                            </div>
                            <div className="flex justify-between">
                              <span>État de propagation :</span>
                              <span className="text-emerald-600 font-bold">Uptime 99.98%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Latence estimée (Ping) :</span>
                              <span className="text-[#d97706] font-bold">~14 ms</span>
                            </div>
                            <div className="text-[9px] leading-relaxed border-t pt-1.5 text-slate-450">
                              🚀 Instructions route: Hops par N1 (Togblékopé, Tsévié, Atakpamé, Kara Regional Access) vers le Cluster Intégré.
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>

                    {/* Form to add a location node */}
                    <Card className="p-5 bg-white border border-[#e5e7eb] rounded-2xl shadow-xs">
                      <h4 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-3">Enregistrer un nouveau hub</h4>
                      
                      <form onSubmit={handleAddLocation} className="space-y-3">
                        <div>
                          <input
                            type="text"
                            required
                            value={newLocName}
                            onChange={(e) => setNewLocName(e.target.value)}
                            placeholder="Nom: Antenne Aného Port, etc..."
                            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            value={newLocRegion}
                            onChange={(e) => setNewLocRegion(e.target.value)}
                            placeholder="Région: Togo / Benin"
                            className="h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                          />
                          <select
                            value={newLocLat}
                            onChange={(e) => {
                              setNewLocLat(e.target.value);
                              // Simple random Lng
                              setNewLocLng((Math.random() * 2 + 1.1).toFixed(3));
                            }}
                            className="h-9 px-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                          >
                            <option value="6.12">Maritime (6.12)</option>
                            <option value="8.05">Plateaux (8.05)</option>
                            <option value="9.55">Centrale / Kara (9.55)</option>
                            <option value="10.85">Savanes (10.85)</option>
                          </select>
                        </div>

                        <button
                          type="submit"
                          className="w-full h-9 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" /> Ajouter à Google Maps
                        </button>
                      </form>
                    </Card>

                  </div>

                  {/* Right panel: Graphic Google Maps Screen Viewport */}
                  <div className="lg:col-span-8 space-y-4">
                    <Card className="p-5 bg-white border border-[#e5e7eb] rounded-3xl shadow-xs relative overflow-hidden flex flex-col justify-between">
                      
                      {/* Sub banner with map style controls and search indicator */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b border-slate-100 pb-3">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 uppercase font-mono tracking-tight flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-red-500" /> Simulateur Google Maps Interactif
                          </h4>
                          <span className="text-[10px] text-slate-400">Position: Togo régional (Lomé principal) • Zoom: {mapZoom.toFixed(1)}x</span>
                        </div>

                        {/* Google style standard controls toolbar */}
                        <div className="flex items-center gap-1.5">
                          <div className="bg-slate-100 p-1 rounded-xl flex gap-1 border border-slate-150">
                            {(["standard", "satellite", "terrain"] as const).map((style) => (
                              <button
                                key={style}
                                onClick={() => setMapStyle(style)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold font-mono uppercase cursor-pointer transition-all ${
                                  mapStyle === style
                                    ? "bg-white text-slate-900 shadow-3xs border border-slate-200/50"
                                    : "text-slate-500 hover:text-slate-800"
                                }`}
                              >
                                {style === "standard" ? "Plan" :
                                 style === "satellite" ? "Satellite" : "Relief"}
                              </button>
                            ))}
                          </div>

                          {/* Traffic overlay indicator toggle */}
                          <button
                            onClick={() => {
                              setMapTraffic(!mapTraffic);
                              triggerToast(`Trafic en direct: ${!mapTraffic ? "Activé" : "Désactivé"}`);
                            }}
                            className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
                              mapTraffic 
                                ? "bg-emerald-50 text-emerald-700 border-emerald-250 shadow-3xs" 
                                : "bg-slate-100 text-slate-500 border-transparent hover:bg-slate-200"
                            }`}
                            title="Trafic en direct (Google Traffic Map)"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {/* GOOGLE MAPS STYLED VIEWPORT GRID FRAME */}
                      <div className="relative h-[330px] w-full rounded-2xl overflow-hidden border border-slate-200/60 bg-slate-100 flex items-center justify-center transition-all duration-300">
                        
                        {/* Dynamic Background Layout matching style */}
                        {mapStyle === "standard" && (
                          <div className="absolute inset-0 bg-[#f4f3f0] transition-colors duration-350">
                            {/* Standard roads representation grids */}
                            <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
                              <line x1="0" y1="165" x2="100%" y2="165" stroke="#ffffff" strokeWidth="8" />
                              <line x1="0" y1="165" x2="100%" y2="165" stroke="#fbd561" strokeWidth="3" />
                              <line x1="180" y1="0" x2="180" y2="100%" stroke="#ffffff" strokeWidth="6" />
                              
                              <line x1="0" y1="50" x2="100%" y2="280" stroke="#ffffff" strokeWidth="4" />
                              <line x1="0" y1="280" x2="100%" y2="140" stroke="#ffffff" strokeWidth="4" />
                            </svg>
                            {/* Forest / Park lands */}
                            <div className="absolute top-10 left-8 w-28 h-20 rounded-full bg-[#e1f1db] blur-sm opacity-60" />
                            <div className="absolute bottom-12 left-20 w-32 h-24 rounded-full bg-[#e1f1db] blur-sm opacity-60" />
                            <div className="absolute top-1/2 right-12 w-20 h-28 rounded-full bg-[#e1f1db] blur-sm opacity-50" />
                          </div>
                        )}

                        {mapStyle === "satellite" && (
                          <div className="absolute inset-0 bg-[#0d1527] transition-colors duration-350">
                            {/* Satellite gridlines / space mesh */}
                            <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(59,130,246,0.15)_0%,transparent_80%] opacity-80" />
                            <div className="absolute inset-0 opacity-[0.2] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
                            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                              {/* Orbital node connection rays */}
                              <circle cx="200" cy="150" r="120" stroke="#3b82f6" strokeWidth="0.5" strokeDasharray="3 3" fill="none" />
                            </svg>
                          </div>
                        )}

                        {mapStyle === "terrain" && (
                          <div className="absolute inset-0 bg-[#efebe4] transition-colors duration-350">
                            {/* Topographical contour layout lines */}
                            <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none">
                              <path d="M-10 80 Q 80 50, 160 120 T 360 80" stroke="#dfd6c6" strokeWidth="1.5" fill="none" />
                              <path d="M-10 130 Q 110 90, 220 180 T 420 120" stroke="#dfd6c6" strokeWidth="1" fill="none" />
                              <path d="M-10 190 Q 140 140, 280 230 T 480 180" stroke="#dfd6c6" strokeWidth="1" fill="none" />
                              <circle cx="280" cy="90" r="45" stroke="#d5c8b2" strokeWidth="1.5" fill="none" />
                              <circle cx="280" cy="90" r="30" stroke="#d5c8b2" strokeWidth="1.5" fill="none" />
                            </svg>
                          </div>
                        )}

                        {/* Sea Body Layer - Gulf of Guinea of Togo beach representation */}
                        <div className="absolute bottom-0 right-0 left-0 h-16 bg-[#c4def6] border-t border-[#adcbe3] opacity-80 flex items-center justify-center font-mono text-[9px] font-bold tracking-widest text-[#5c8caa] select-none pointer-events-none">
                          🌊 GOLFE DE GUINÉE • TOGO BEACH SECTOR
                        </div>

                        {/* LIVE TRAFFIC OVERLAY LINES (Bright neon glows) */}
                        {mapTraffic && (
                          <svg className="absolute inset-0 w-full h-full opacity-90 pointer-events-none">
                            {/* Traffic lines overlapping the roads */}
                            <polyline points="0,165 240,165 400,120 500,240" stroke="#10b981" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                            <polyline points="180,0 180,165" stroke="#ef4444" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                            <polyline points="0,50 140,140 280,165 500,165" stroke="#f59e0b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                          </svg>
                        )}

                        {/* DYNAMIC ITINERARY CONNECTIONS (Dashed beams connecting route source and dest) */}
                        {(() => {
                          const srcNode = mapLocations.find(l => l.id === routeSource);
                          const destNode = mapLocations.find(l => l.id === routeDest);

                          if (srcNode && destNode && srcNode.id !== destNode.id) {
                            // Simple projection
                            const baseLat = 6.0; const baseLng = 1.0;
                            const dx1 = (srcNode.lng - baseLng) * 20; const dy1 = -(srcNode.lat - baseLat) * 25;
                            const dx2 = (destNode.lng - baseLng) * 20; const dy2 = -(destNode.lat - baseLat) * 25;

                            const sX = 50 + dx1; const sY = 50 + dy1;
                            const dX = 50 + dx2; const dY = 50 + dy2;

                            return (
                              <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                                <motion.line
                                  x1={`${sX}%`}
                                  y1={`${sY}%`}
                                  x2={`${dX}%`}
                                  y2={`${dY}%`}
                                  stroke="#3b82f6"
                                  strokeWidth="2.5"
                                  strokeDasharray="6 4"
                                  initial={{ strokeDashoffset: 0 }}
                                  animate={{ strokeDashoffset: -20 }}
                                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                />
                                <circle cx={`${sX}%`} cy={`${sY}%`} r="3.5" fill="#fbd561" />
                                <circle cx={`${dX}%`} cy={`${dY}%`} r="3.5" fill="#ef4444" />
                              </svg>
                            );
                          }
                          return null;
                        })()}

                        {/* COORDINATE ZOOMABLE STAGE LAYER */}
                        <motion.div 
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          style={{ scale: mapZoom, x: mapPanX, y: mapPanY }}
                          transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        >
                          {/* Pulsating City Nodes */}
                          {mapLocations.map((loc) => {
                            const baseLat = 6.0;
                            const baseLng = 1.0;
                            const dx = (loc.lng - baseLng) * 20;
                            const dy = -(loc.lat - baseLat) * 25;

                            const topCoord = Math.max(12, Math.min(88, 50 + dy));
                            const leftCoord = Math.max(12, Math.min(88, 50 + dx));

                            const isSelected = selectedLoc?.id === loc.id;

                            return (
                              <button
                                key={loc.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedLoc(loc);
                                  triggerToast(`Sélection: ${loc.name}`);
                                }}
                                className="absolute pointer-events-auto cursor-pointer group active:scale-95 transition-transform z-20"
                                style={{ top: `${topCoord}%`, left: `${leftCoord}%`, transform: "translate(-50%, -50%)" }}
                              >
                                {loc.status === "Actif" && (
                                  <span className="absolute -inset-2.5 rounded-full bg-blue-500/20 animate-ping duration-1500" />
                                )}
                                
                                {/* Standard Google Maps style pin anchor */}
                                <div className={`flex flex-col items-center transition-all ${isSelected ? "scale-140" : "scale-100 group-hover:scale-115"}`}>
                                  {/* Pin Shape */}
                                  <div className={`p-1.5 rounded-full border border-white text-white shadow-md flex items-center justify-center ${
                                    isSelected ? "bg-red-500" :
                                    loc.status === "Actif" ? "bg-blue-600" :
                                    loc.status === "Maintenance" ? "bg-amber-500" : "bg-slate-400"
                                  }`}>
                                    <MapPin className="w-3.5 h-3.5" />
                                  </div>
                                  
                                  {/* Little arrow at bottom */}
                                  <div className={`w-1.5 h-1.5 rotate-45 -mt-0.5 border-r border-b border-white ${
                                    isSelected ? "bg-red-500" :
                                    loc.status === "Actif" ? "bg-blue-600" : "bg-slate-455"
                                  }`} />
                                </div>

                                {/* Label Box */}
                                <div className="absolute left-1/2 -bottom-6 -translate-x-1/2 bg-white/90 border border-slate-250 font-sans font-bold text-[9px] text-slate-900 rounded-md px-1 py-0.2 shadow-sm uppercase whitespace-nowrap z-30 transition-all opacity-85 group-hover:opacity-100">
                                  {loc.name.substring(0, 10)}..
                                </div>
                              </button>
                            );
                          })}
                        </motion.div>

                        {/* FLOATING ZOOM AND PAN SIDE PANEL IN GOOGLE MAP DIALOG */}
                        <div className="absolute bottom-20 right-4 z-40 bg-white shadow-xl rounded-xl border border-slate-200 p-1.5 flex flex-col gap-1 text-slate-800">
                          <button
                            onClick={() => {
                              setMapZoom(prev => Math.min(3, prev + 0.2));
                              triggerToast("Zoom avant (+)");
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-900 cursor-pointer text-xs font-bold font-mono text-center block"
                            title="Zoom avant (+)"
                          >
                            ➕
                          </button>
                          <hr className="border-slate-100" />
                          <button
                            onClick={() => {
                              setMapZoom(prev => Math.max(0.6, prev - 0.2));
                              triggerToast("Zoom arrière (-)");
                            }}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-900 cursor-pointer text-xs font-bold font-mono text-center block"
                            title="Zoom arrière (-)"
                          >
                            ➖
                          </button>
                        </div>

                        {/* FLOATING COORDINATE COMPASS (Google Map look) */}
                        <div className="absolute top-4 right-4 z-40 bg-white/95 px-3 py-1.5 rounded-xl border border-slate-200/80 shadow-md font-mono text-[9px] text-slate-700 font-bold flex items-center gap-1.5 pointer-events-none">
                          <Compass className="w-3.5 h-3.5 text-blue-600 animate-spin-slow" />
                          <span>9° 33&apos; N, 1° 11&apos; E</span>
                        </div>

                      </div>

                      {/* Google Maps detailed summary card under map */}
                      {selectedLoc ? (
                        <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 mt-4">
                          <div className="flex items-start gap-3">
                            {/* Google Street Map placeholder preview */}
                            <div className="w-16 h-16 rounded-xl bg-slate-200 border border-slate-300 flex-shrink-0 relative overflow-hidden flex items-center justify-center select-none font-mono text-[8px] text-slate-400 uppercase text-center font-bold">
                              STREET VIEW
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-extrabold text-slate-950">{selectedLoc.name}</span>
                                <span className={`px-2 py-0.1 text-[9px] font-mono font-bold rounded-md uppercase ${
                                  selectedLoc.status === "Actif" ? "bg-emerald-50 text-emerald-700 border-emerald-200 border" :
                                  selectedLoc.status === "Maintenance" ? "bg-amber-50 text-amber-700 border-amber-200 border" :
                                  "bg-slate-100 text-slate-500 border border-slate-200"
                                }`}>
                                  {selectedLoc.status}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-0.5">Région de <strong className="font-semibold text-slate-700">{selectedLoc.region}</strong> • Lat: {selectedLoc.lat.toFixed(4)}, Lng: {selectedLoc.lng.toFixed(4)}</p>
                              <div className="flex items-center gap-3 text-[10px] text-blue-600 font-semibold font-mono mt-1">
                                <span>⚡ Latence stable</span>
                                <span>🌐 Bande passante: {Math.floor(selectedLoc.load * 1.5 + 40)} Mb/s</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 shrink-0">
                            <div className="text-right">
                              <span className="text-[10px] font-mono text-slate-400 block font-semibold leading-none">CHARGE SYSTÈME</span>
                              <span className="text-xs font-mono font-bold text-slate-800">{selectedLoc.load}% d&apos;activité</span>
                            </div>

                            <button
                              onClick={() => deleteLocation(selectedLoc.id)}
                              className="p-2.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-all cursor-pointer"
                              title="Désinstaller le relais"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 text-center border border-dashed rounded-2xl text-slate-400 font-mono text-xs mt-4">
                          Indiquez un relais d&apos;infrastructure sur Google Maps pour inspecter ses liaisons micro-ondes.
                        </div>
                      )}

                    </Card>
                  </div>

                </div>
              </motion.div>
            )}

            {/* PAYMENT GATEWAY INTERACTION TAB */}
            {activeTab === "payment" && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left Column: Form Setup */}
                  <div className="lg:col-span-7">
                    <Card className="p-6 md:p-8 bg-white border-[#e5e7eb] rounded-3xl shadow-xs">
                      
                      <div className="mb-6">
                        <h3 className="text-sm font-bold text-slate-950">Guichet d&apos;Encaissement client - Mix by YSS</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Configurez et validez des flux de règlement instantanés par Carte ou Mobile Money (T-Money & Flooz).</p>
                      </div>

                      <form onSubmit={handleProcessPayment} className="space-y-6">
                        
                        {/* Selector Payment Mode */}
                        <div className="space-y-2">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Mode de règlement</label>
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setPaymentMethod("mobile");
                                setCheckoutStatus("idle");
                              }}
                              className={`h-11 rounded-xl border font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                                paymentMethod === "mobile"
                                  ? "bg-slate-900 border-slate-900 text-white shadow-2xs"
                                  : "bg-[#f8fafc] border-[#e2e8f0] text-slate-600 hover:bg-slate-100"
                              }`}
                            >
                              <Phone className="w-4 h-4" /> Mobile Money (Togo/Bénin)
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setPaymentMethod("card");
                                setCheckoutStatus("idle");
                              }}
                              className={`h-11 rounded-xl border font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                                paymentMethod === "card"
                                  ? "bg-slate-900 border-slate-900 text-white shadow-2xs"
                                  : "bg-[#f8fafc] border-[#e2e8f0] text-slate-600 hover:bg-slate-100"
                              }`}
                            >
                              <CreditCard className="w-4 h-4" /> Carte Bancaire (Visa/Mastercard)
                            </button>
                          </div>
                        </div>

                        {/* Amount */}
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Montant du versement (F CFA)</label>
                          <input
                            type="number"
                            required
                            value={paidAmount}
                            onChange={(e) => setPaidAmount(e.target.value)}
                            placeholder="Montant en FCFA"
                            className="w-full h-11 px-4 bg-slate-5 border border-[#e2e8f0] rounded-xl text-sm font-bold text-slate-900 font-mono"
                          />
                        </div>

                        {/* PAYMENT OPTION: MOBILE MONEY */}
                        {paymentMethod === "mobile" && (
                          <div className="space-y-4 p-4 rounded-2xl bg-[#eff6ff] border border-blue-150">
                            
                            <div className="space-y-1.5">
                              <label className="text-[10px] font-mono font-bold text-blue-900 uppercase">Opérateur Mobile Money</label>
                              <div className="flex gap-3">
                                <button
                                  type="button"
                                  onClick={() => setMobileProvider("tmoney")}
                                  className={`flex-1 h-10 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 uppercase font-mono ${
                                    mobileProvider === "tmoney"
                                      ? "bg-white text-blue-700 border-blue-400 shadow-2xs"
                                      : "bg-transparent text-slate-500 border-transparent hover:text-slate-800"
                                  }`}
                                >
                                  T-Money (Mix by YSS)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setMobileProvider("flooz")}
                                  className={`flex-1 h-10 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 uppercase font-mono ${
                                    mobileProvider === "flooz"
                                      ? "bg-white text-indigo-700 border-indigo-400 shadow-2xs"
                                      : "bg-transparent text-slate-500 border-transparent hover:text-slate-800"
                                  }`}
                                >
                                  Moov Flooz
                                </button>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-mono font-bold text-blue-900 uppercase">Numéro de téléphone payeur</label>
                              <div className="relative">
                                <span className="absolute left-3.5 top-3 text-xs font-mono font-semibold text-slate-600">+228</span>
                                <input
                                  type="tel"
                                  required
                                  value={payPhone}
                                  onChange={(e) => setPayPhone(e.target.value)}
                                  placeholder="Ex: 90 12 34 56"
                                  className="w-full h-10 pl-14 pr-4 bg-white border border-[#bfdbfe] rounded-xl text-xs font-mono focus:outline-hidden focus:border-blue-500 text-slate-900"
                                />
                              </div>
                              <span className="text-[10px] text-blue-600 font-medium block mt-1">La passerelle Mix by YSS enverra une invite de validation USSD sur ce terminal.</span>
                            </div>

                          </div>
                        )}

                        {/* PAYMENT OPTION: CREDIT CARD */}
                        {paymentMethod === "card" && (
                          <div className="space-y-4 p-4 rounded-2xl bg-slate-50 border border-[#e2e8f0]">
                            
                            <div className="space-y-1">
                              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Titulaire de la carte</label>
                              <input
                                type="text"
                                required={paymentMethod === "card"}
                                value={payCardName}
                                onChange={(e) => setPayCardName(e.target.value)}
                                placeholder="Nom écrit sur la face avant"
                                className="w-full h-10 px-3 bg-white border border-[#e2e8f0] rounded-xl text-xs text-slate-900 font-semibold"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Numéro de Carte bancaire</label>
                              <input
                                type="text"
                                required={paymentMethod === "card"}
                                value={payCardNumber}
                                onChange={(e) => setPayCardNumber(e.target.value)}
                                placeholder="4000 1234 5678 9010"
                                className="w-full h-10 px-3 bg-white border border-[#e2e8f0] rounded-xl text-xs font-mono text-slate-900"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-3.5">
                              <div className="space-y-0.5">
                                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Date d&apos;expiration</label>
                                <input
                                  type="text"
                                  required={paymentMethod === "card"}
                                  value={payCardExpiry}
                                  onChange={(e) => setPayCardExpiry(e.target.value)}
                                  placeholder="MM/AA"
                                  className="w-full h-10 px-3 bg-white border border-[#e2e8f0] rounded-xl text-xs font-mono text-slate-900"
                                />
                              </div>
                              <div className="space-y-0.5">
                                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Code de sécurité (CVV)</label>
                                <input
                                  type="password"
                                  required={paymentMethod === "card"}
                                  value={payCardCVV}
                                  onChange={(e) => setPayCardCVV(e.target.value)}
                                  placeholder="Ex: 312"
                                  maxLength={3}
                                  className="w-full h-10 px-3 bg-white border border-[#e2e8f0] rounded-xl text-xs font-mono text-slate-900"
                                />
                              </div>
                            </div>

                          </div>
                        )}

                        {/* Submit Actions */}
                        {checkoutStatus === "processing" ? (
                          <div className="flex flex-col items-center justify-center py-6">
                            <RefreshCw className="w-8 h-8 text-blue-500 animate-spin mb-3" />
                            <p className="text-xs font-bold font-mono text-slate-500 uppercase">Communication Passerelle en cours...</p>
                          </div>
                        ) : checkoutStatus === "success" ? (
                          <div className="p-4 bg-emerald-50 border border-emerald-250 rounded-2xl text-center space-y-2">
                            <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                            <h4 className="text-xs font-bold text-emerald-850 uppercase font-mono">Paiement autorisé et encaissé</h4>
                            <p className="text-[11px] text-emerald-700">Ref facture: <strong className="font-mono font-semibold">{receiptNumber}</strong></p>
                            
                            <button
                              type="button"
                              onClick={() => setCheckoutStatus("idle")}
                              className="text-xs text-blue-600 border border-blue-200 bg-white hover:bg-blue-50 px-3 py-1.5 rounded-lg font-semibold mt-2 cursor-pointer inline-block"
                            >
                              Réinitialiser et re-essayer
                            </button>
                          </div>
                        ) : (
                          <button
                            type="submit"
                            className="w-full h-11 bg-slate-950 hover:bg-slate-900 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer shadow-md text-center inline-block"
                          >
                            Autoriser l&apos;encaissement de {Number(paidAmount).toLocaleString()} F CFA
                          </button>
                        )}

                      </form>
                    </Card>
                  </div>

                  {/* Right Column: Receipt simulation demo */}
                  <div className="lg:col-span-5">
                    <Card className="p-6 bg-[#1e293b] text-slate-100 rounded-3xl shrink-0 space-y-4 shadow-md font-mono text-xs border border-slate-800">
                      
                      <div className="border-b border-dashed border-slate-700 pb-3 text-center">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">DEMO VERSEMENT APPLI</span>
                        <h4 className="text-sm font-bold mt-1 text-white uppercase">MIX BY YSS GUEST TERMINAL</h4>
                      </div>

                      <div className="space-y-2 pt-1">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Statut terminal:</span>
                          <span className="text-emerald-400 font-bold flex items-center gap-1">
                            <span className="w-2 h-2 rounded bg-emerald-400 animate-pulse inline-block" /> ONLINE
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Média de test:</span>
                          <span>PASSERELLE ACTIVE</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Montant simulé:</span>
                          <span className="font-bold text-white">{Number(paidAmount).toLocaleString() || 0} F CFA</span>
                        </div>
                      </div>

                      {/* Receipt body details */}
                      <div className="space-y-2.5 p-3.5 bg-slate-900/40 rounded-xl text-[10px]">
                        <p className="text-yellow-400 block font-bold mb-1 uppercase tracking-wide">🔍 Comment essayer la démo ?</p>
                        <p className="leading-relaxed">
                          1. Conservez l&apos;option de paiement Mobile money.<br />
                          2. Saisissez votre numéro de téléphone de test (ex: +228 90112233).<br />
                          3. Cliquez sur le bouton d&apos;autorisation noir.<br />
                          4. Obtenez instantanément un reçu de paiement et une simulation en direct !
                        </p>
                      </div>

                      <div className="border-t border-dashed border-slate-700 pt-3 text-center text-slate-450 text-[10px]">
                        COMPOSANT SPA • INTERACTION FLUIDE
                      </div>

                    </Card>
                  </div>

                </div>
              </motion.div>
            )}

            {/* TESTIMONIALS CONFIGURATOR */}
            {activeTab === "testimonials" && (
              <motion.div
                key="testimonials"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Form */}
                  <Card className="p-6 bg-white border-[#e5e7eb] rounded-3xl shadow-xs h-fit">
                    <div className="mb-4">
                      <h3 className="text-sm font-bold text-slate-900">Ajouter une nouvelle évaluation d&apos;accueil</h3>
                      <p className="text-xs text-slate-500">Insérez un nouvel avis utilisateur pour enrichir le carrousel interactif d&apos;origine.</p>
                    </div>

                    <form onSubmit={handleAddTestimonial} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold text-slate-450 uppercase mb-1 block">Nom Complet</label>
                          <input
                            type="text"
                            required
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            placeholder="Ex: Sarah Mandji"
                            className="w-full h-10 px-3 bg-slate-5 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500 text-slate-900"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono font-bold text-slate-450 uppercase mb-1 block">Désignation</label>
                          <input
                            type="text"
                            required
                            value={newDesignation}
                            onChange={(e) => setNewDesignation(e.target.value)}
                            placeholder="Ex: Fondatrice Creative Space"
                            className="w-full h-10 px-3 bg-slate-5 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500 text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-450 uppercase mb-1 block">Témoignage (Citation)</label>
                        <textarea
                          required
                          value={newQuote}
                          onChange={(e) => setNewQuote(e.target.value)}
                          placeholder="Saisissez l'évaluation complète ici..."
                          className="w-full p-3 h-24 bg-slate-5 border border-[#e2e8f0] rounded-xl text-xs focus:outline-hidden focus:border-blue-500 text-slate-900 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full h-10 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer shadow-2xs"
                      >
                        Enregistrer l&apos;évaluation
                      </button>
                    </form>
                  </Card>

                  {/* List of current reviews */}
                  <Card className="p-6 bg-white border-[#e5e7eb] rounded-3xl shadow-xs">
                    <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest mb-4">Évaluations actives on-site</h3>
                    
                    <div className="space-y-3 max-h-[400px] overflow-y-auto">
                      {testimonials.map((test, index) => (
                        <div
                          key={index}
                          className="p-4 rounded-2xl bg-slate-50 border border-[#e2e8f0] flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={test.src}
                              className="w-10 h-10 rounded-full object-cover border border-[#e2e8f0]"
                              alt="Avis de marque"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <span className="text-xs font-bold text-slate-900 block">{test.name}</span>
                              <span className="text-[10px] font-mono text-slate-500">{test.designation}</span>
                              <p className="text-[11px] text-slate-600 italic line-clamp-1 mt-0.5">&quot;{test.quote}&quot;</p>
                            </div>
                          </div>

                          <button
                            onClick={() => handleDeleteTestimonial(index)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                            title="Supprimer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </Card>

                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>
    </div>
  );
}

function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}
