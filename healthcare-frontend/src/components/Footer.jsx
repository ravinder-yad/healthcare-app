import React from 'react';
import {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Mail,
    Phone,
    MapPin,
    ChevronRight,
    Heart,
    Send
} from 'lucide-react';
import logo from '../assets/logo.png';

const Footer = ({ language }) => {
    const isEnglish = language === "EN";

    const content = {
        EN: {
            desc: "Providing world-class healthcare with compassion and excellence. Your health is our priority 24/7.",
            quickLinks: "Quick Links",
            services: "Specialties",
            contact: "Get in Touch",
            newsletter: "Newsletter",
            placeholder: "Your Email",
            rights: "All Rights Reserved",
            links: ["Home", "About Us", "Doctors", "Contact"],
            specialties: ["Cardiology", "Neurology", "Orthopedics", "Pediatrics"]
        },
        HI: {
            desc: "सहानुभूति और उत्कृष्टता के साथ विश्व स्तरीय स्वास्थ्य सेवा प्रदान करना। आपका स्वास्थ्य हमारी प्राथमिकता है 24/7।",
            quickLinks: "त्वरित संपर्क",
            services: "विशेषज्ञताएं",
            contact: "संपर्क करें",
            newsletter: "न्यूज़लेटर",
            placeholder: "आपका ईमेल",
            rights: "सर्वाधिकार सुरक्षित",
            links: ["होम", "हमारे बारे में", "डॉक्टर्स", "संपर्क"],
            specialties: ["कार्डियोलॉजी", "न्यूरोलॉजी", "ऑर्थोपेडिक्स", "बाल रोग"]
        }
    };

    const t = content[language];

    return (
        <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-24 font-medium transition-colors">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* Brand & Desc */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white rounded-xl p-1 shadow-lg shadow-white/10">
                                <img src={logo} alt="Logo" className="w-full h-full object-contain" />
                            </div>
                            <span className="text-2xl font-black text-white tracking-tight">HealthCare</span>
                        </div>
                        <p className="leading-relaxed text-slate-400">{t.desc}</p>
                        <div className="flex gap-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white hover:bg-blue-600 hover:-translate-y-1 transition-all shadow-inner">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white text-lg font-black mb-8 flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                            {t.quickLinks}
                        </h4>
                        <ul className="space-y-4 text-sm font-bold">
                            {t.links.map((link, i) => (
                                <li key={i}>
                                    <a href="#" className="flex items-center gap-2 hover:text-white transition-colors group">
                                        <ChevronRight size={16} className="text-blue-600 group-hover:translate-x-1 transition-transform" />
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Specialties */}
                    <div>
                        <h4 className="text-white text-lg font-black mb-8 flex items-center gap-2">
                            <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                            {t.services}
                        </h4>
                        <ul className="space-y-4 text-sm font-bold">
                            {t.specialties.map((spec, i) => (
                                <li key={i}>
                                    <a href="#" className="flex items-center gap-2 hover:text-white transition-colors group">
                                        <ChevronRight size={16} className="text-indigo-600 group-hover:translate-x-1 transition-transform" />
                                        {spec}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div className="space-y-8">
                        <div>
                            <h4 className="text-white text-lg font-black mb-8 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-pink-500 rounded-full"></span>
                                {t.newsletter}
                            </h4>
                            <div className="relative group">
                                <input
                                    type="email"
                                    placeholder={t.placeholder}
                                    className="w-full bg-slate-800 border-2 border-slate-700 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-blue-600 transition-colors pr-14"
                                />
                                <button className="absolute right-2 top-2 bottom-2 w-10 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors">
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-sm">
                                <div className="w-10 h-10 rounded-xl bg-slate-800 shrink-0 flex items-center justify-center text-blue-500 shadow-inner">
                                    <MapPin size={20} />
                                </div>
                                <span>Alwar, Rajasthan, India</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                                <div className="w-10 h-10 rounded-xl bg-slate-800 shrink-0 flex items-center justify-center text-blue-500 shadow-inner">
                                    <Phone size={20} />
                                </div>
                                <span>+91 98765 43210</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-black uppercase tracking-widest">
                    <p>© 2024 HealthCare Hospital. {t.rights}.</p>
                    <div className="flex items-center gap-2 text-slate-500 uppercase">
                        Made with <Heart size={14} className="text-red-500 animate-pulse fill-current" /> in Rajasthan
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
