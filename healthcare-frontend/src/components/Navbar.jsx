import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Navbar.css";
import {
  Home,
  Info,
  Building2,
  UserRound,
  Heart,
  PhoneCall,
  Globe,
  Moon,
  Sun,
  Search,
  ChevronDown,
  Calendar,
  X,
  Menu,
  Mail,
  Clock,
  MapPin,
  Bell,
  Navigation as NavigationIcon,
  MessageSquare,
  AlertCircle,
  Phone,
  ArrowRight,
  Lock,
} from "lucide-react";

const Navbar = ({ isDarkMode, toggleDarkMode, language, setLanguage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isEnglish = language === "EN";

  const navLinks = [
    { en: "Home", hi: "होम", path: "/" },
    { en: "About", hi: "हमारे बारे में", path: "/about" },
    { en: "Services", hi: "सेवाएं", path: "/services" },
    { en: "Doctors", hi: "डॉक्टर्स", path: "/doctors" },
    { en: "Stories", hi: "कहानियां", path: "/stories" },
    { en: "Contact", hi: "संपर्क", path: "/contact" },
  ];

  const services = [
    { en: "Cardiology", hi: "कार्डियोलॉजी", icon: "❤️", desc: "Heart Specialist", path: "/services/cardiology" },
    { en: "Neurology", hi: "न्यूरोलॉजी", icon: "🧠", desc: "Brain Care", path: "/services/neurology" },
    { en: "Orthopedic", hi: "ऑर्थोपेडिक्स", icon: "🦴", desc: "Bone & Joints", path: "/services/orthopedic" },
    { en: "Dental", hi: "डेंटल", icon: "😁", desc: "Teeth Care", path: "/services/dental" },
    { en: "Emergency", hi: "एमर्जेंसी", icon: "🚑", desc: "24/7 Support", path: "/emergency" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] animate-fade-in">
      {/* 🔝 2.A. TOP STRIP (Height: 35px) */}
      <div className="hidden lg:block top-strip-gradient text-white h-[35px] overflow-hidden">
        <div className="container mx-auto px-10 flex justify-between items-center h-full text-xs font-medium">
          <div className="flex items-center gap-6">
            <a href="tel:108" className="flex items-center gap-2 emergency-blink font-bold text-white">
              <span className="bg-red-500 px-2 py-0.5 rounded animate-pulse">EMERGENCY</span>
              <span>+91 98765 43210</span>
            </a>
            <div className="flex items-center gap-2 opacity-90">
              <Clock size={14} />
              <span>24/7 Support Available</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setLanguage(isEnglish ? "HI" : "EN")}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Globe size={14} />
              <span>{isEnglish ? "ENGLISH | हिंदी" : "हिंदी | ENGLISH"}</span>
            </button>
            <div className="flex items-center gap-4 opacity-90">
              <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-100">
                <NavigationIcon size={14} />
                <span>Location</span>
              </div>
              <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-100">
                <MessageSquare size={14} />
                <span>Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🧭 2.B. MAIN NAVBAR (Height: 80px) */}
      <nav
        className={`
          w-full transition-all duration-500
          ${isScrolled
            ? "nav-glass-blueprint h-[70px] shadow-lg shadow-blue-500/10"
            : "bg-white dark:bg-[#0f172a] h-[80px] border-b border-gray-100 dark:border-white/5"}
        `}
      >
        <div className="container mx-auto px-10 h-full flex justify-between items-center">
          {/* 🏥 LEFT SIDE: Logo */}
          <Link to="/" className="flex items-center gap-3 group relative">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:rotate-6 transition-transform">
              <Building2 className="text-white" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight text-blue-600 dark:text-blue-400 leading-none">
                HEALTH<span className="text-gray-900 dark:text-white">CARE</span>
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase leading-none mt-1">
                Premium Medical Care
              </span>
            </div>
          </Link>

          {/* 📍 CENTER: Main Navigation Links */}
          <div className="hidden xl:flex items-center gap-10">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.en}
                to={link.path}
                className="font-bold text-[15px] text-gray-700 dark:text-white/90 link-underline hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {isEnglish ? link.en : link.hi}
              </Link>
            ))}

            {/* 🔽 SERVICES DROPDOWN (Grid Layout) */}
            <div
              className="relative group h-full flex items-center"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1.5 font-bold text-[15px] text-gray-700 dark:text-white/90 link-underline group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {isEnglish ? "Services" : "सेवाएं"}
                <ChevronDown size={16} className={`transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className={`
                absolute top-full -left-1/2 pt-4 transition-all duration-300
                ${servicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-4'}
              `}>
                <div className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 w-[450px] overflow-hidden">
                  <div className="p-4 bg-gray-50/50 dark:bg-white/5 border-b border-gray-100 dark:border-white/5">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Our Specialties</span>
                  </div>
                  <div className="dropdown-grid-container px-4 py-6">
                    {services.map((s) => {
                      const ServiceContent = (
                        <>
                          <span className="text-2xl group-hover/item:scale-110 transition-transform">{s.icon}</span>
                          <div className="flex flex-col">
                            <span className="font-bold text-sm text-gray-800 dark:text-white group-hover/item:text-blue-600">{isEnglish ? s.en : s.hi}</span>
                            <span className="text-[11px] text-gray-500 dark:text-gray-400">{s.desc}</span>
                          </div>
                        </>
                      );

                      return s.path ? (
                        <Link
                          key={s.en}
                          to={s.path}
                          className="group/item flex items-start gap-4 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-600/10 transition-all border border-transparent hover:border-blue-100 dark:hover:border-blue-500/20"
                          onClick={() => setServicesOpen(false)}
                        >
                          {ServiceContent}
                        </Link>
                      ) : (
                        <a
                          key={s.en}
                          href="#"
                          className="group/item flex items-start gap-4 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-600/10 transition-all border border-transparent hover:border-blue-100 dark:hover:border-blue-500/20"
                        >
                          {ServiceContent}
                        </a>
                      );
                    })}
                  </div>
                  <Link
                    to="/services"
                    className="p-4 bg-blue-600 text-white flex justify-between items-center group/btn cursor-pointer"
                    onClick={() => setServicesOpen(false)}
                  >
                    <span className="text-sm font-bold">View All Departments</span>
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.en}
                to={link.path}
                className="font-bold text-[15px] text-gray-700 dark:text-white/90 link-underline hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {isEnglish ? link.en : link.hi}
              </Link>
            ))}
          </div>

          {/* 👉 RIGHT SIDE: Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors relative">
                <Search size={22} className="text-gray-500 dark:text-gray-400" />
              </button>
              <button
                onClick={toggleDarkMode}
                className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors"
                title="Toggle Theme"
              >
                {isDarkMode ? <Sun size={22} className="text-yellow-400" /> : <Moon size={22} className="text-gray-600" />}
              </button>
              <button className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors relative">
                <Bell size={22} className="text-gray-500 dark:text-gray-400" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#0f172a]"></span>
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <Link
                to="/register"
                className="btn-login-outline text-sm"
              >
                {isEnglish ? "Login" : "लॉगिन"}
              </Link>
              <button
                className="btn-cta-premium text-sm flex items-center gap-2"
              >
                <Calendar size={18} />
                {isEnglish ? "Book Appointment" : "अपॉइंटमेंट"}
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="xl:hidden p-3 rounded-2xl bg-gray-100 dark:bg-white/10 hover:bg-blue-50 dark:hover:bg-blue-600/10 transition-colors"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={26} className="text-gray-800 dark:text-white" />
            </button>
          </div>
        </div>
      </nav>

      {/* 📱 5. MOBILE VIEW SIDE DRAWER */}
      <div
        className={`fixed inset-0 z-[2001] bg-slate-900/40 backdrop-blur-md transition-opacity duration-500 xl:hidden ${mobileOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={() => setMobileOpen(false)}
      >
        <div
          className={`absolute right-0 top-0 bottom-0 w-[85%] max-w-[400px] bg-white dark:bg-[#0f172a] mobile-drawer-shadow transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex flex-col h-full overflow-hidden">
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-blue-600">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Building2 className="text-white" size={24} />
                </div>
                <span className="font-extrabold text-2xl text-white tracking-tight">HealthCare</span>
              </div>
              <button onClick={() => setMobileOpen(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex-1 overflow-y-auto py-8 px-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.en}
                  to={link.path}
                  className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-blue-50 dark:hover:bg-blue-600/10 hover:text-blue-600 dark:text-white transition-all group"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="font-bold text-lg">{isEnglish ? link.en : link.hi}</span>
                  <ArrowRight size={20} className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </Link>
              ))}

              {/* Mobile Services Section */}
              <div className="pt-4 space-y-3">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 text-neon-blue">Services</span>
                <div className="grid grid-cols-2 gap-3">
                  {services.map((s) => (
                    <Link key={s.en} to={s.path || "#"} onClick={() => setMobileOpen(false)} className="p-4 rounded-2xl border border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col items-center gap-2">
                      <span className="text-2xl">{s.icon}</span>
                      <span className="font-bold text-xs dark:text-white">{isEnglish ? s.en : s.hi}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-6 bg-slate-50 dark:bg-slate-800/30 border-t border-gray-100 dark:border-white/5 space-y-4">
              <div className="flex gap-3">
                <button
                  onClick={() => setLanguage(isEnglish ? "HI" : "EN")}
                  className="flex-1 py-3.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl font-bold flex items-center justify-center gap-2 dark:text-white"
                >
                  <Globe size={18} className="text-blue-500" />
                  {isEnglish ? "हिंदी" : "English"}
                </button>
                <button
                  onClick={toggleDarkMode}
                  className="w-14 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl flex items-center justify-center dark:text-white text-gray-600"
                >
                  {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
              {/* Premium CTA Button */}
              <Link
                to="/register"
                className="px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl flex items-center gap-3 group/cta hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-all ring-4 ring-slate-100 dark:ring-white/5 active:scale-95"
              >
                <Lock size={14} className="group-hover/cta:rotate-12 transition-transform" />
                {isEnglish ? "Login / Clinic Connect" : "लॉगिन / क्लिनिक कनेक्ट"}
              </Link>
              <button className="w-full btn-cta-premium py-4 shadow-xl shadow-blue-500/30">
                Book Appointment
              </button>

              <div className="p-4 bg-red-600 rounded-2xl text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center animate-pulse">
                    <Phone size={18} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-black opacity-80 leading-none">Emergency</span>
                    <span className="font-black text-lg leading-tight tracking-tighter">Dial 108</span>
                  </div>
                </div>
                <ArrowRight size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;