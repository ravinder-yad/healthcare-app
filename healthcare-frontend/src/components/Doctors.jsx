import React, { useState, useMemo } from 'react';
import {
    Search,
    Filter,
    Star,
    MapPin,
    Calendar,
    ArrowRight,
    Stethoscope,
    Clock,
    UserRound,
    ShieldCheck,
    Award,
    Video
} from 'lucide-react';
import { doctorsData } from '../data/doctorsData';

const Doctors = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('All');

    const specialties = useMemo(() => {
        const s = new Set(doctorsData.map(doc => doc.specialty.EN));
        return ['All', ...Array.from(s)];
    }, []);

    const filteredDoctors = useMemo(() => {
        return doctorsData.filter(doc => {
            const matchesSearch =
                doc.name.EN.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doc.name.HI.includes(searchTerm) ||
                doc.specialty.EN.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doc.specialty.HI.includes(searchTerm);

            const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty.EN === selectedSpecialty;

            return matchesSearch && matchesSpecialty;
        });
    }, [searchTerm, selectedSpecialty]);

    const t = {
        EN: {
            heroTitle: "Find Your Specialist",
            heroSub: "Consult with India's top medical experts from the comfort of your home or in-person.",
            searchPlaceholder: "Search doctors by name or specialty...",
            noResults: "No doctors found matching your criteria.",
            experience: "Years Experience",
            bookNow: "Book Appointment",
            viewProfile: "View Profile",
            specialties: "Specialties",
            online: "Online",
            inSurgery: "In Surgery",
            offline: "Offline",
            consulting: "Consulting",
            onBreak: "On Break"
        },
        HI: {
            heroTitle: "अपना विशेषज्ञ खोजें",
            heroSub: "अपने घर के आराम से या व्यक्तिगत रूप से भारत के शीर्ष चिकित्सा विशेषज्ञों से परामर्श करें।",
            searchPlaceholder: "नाम या विशेषज्ञता के आधार पर डॉक्टरों को खोजें...",
            noResults: "आपकी कसौटी से मेल खाने वाला कोई डॉक्टर नहीं मिला।",
            experience: "वर्षों का अनुभव",
            bookNow: "अपॉइंटमेंट लें",
            viewProfile: "प्रोफ़ाइल देखें",
            specialties: "विशेषज्ञताएं",
            online: "ऑनलाइन",
            inSurgery: "सर्जरी में",
            offline: "ऑफलाइन",
            consulting: "परामर्श",
            onBreak: "ब्रेक पर"
        }
    }[language];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Online': return 'bg-emerald-500';
            case 'In Surgery': return 'bg-red-500';
            case 'Consulting': return 'bg-amber-500';
            case 'On Break': return 'bg-blue-500';
            default: return 'bg-gray-400';
        }
    };

    return (
        <div className="pt-20 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-500 pb-20">
            {/* 1. Hero & Search Section */}
            <section className="relative py-24 bg-[#0a0f1d] text-white overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -mr-40 -mt-20"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] -ml-20 -mb-20"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 mb-8">
                        <ShieldCheck size={18} className="text-blue-400" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Professionals</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl text-blue-100/60 max-w-2xl mx-auto font-medium mb-12">
                        {t.heroSub}
                    </p>

                    <div className="max-w-3xl mx-auto relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] blur opacity-25 group-focus-within:opacity-50 transition duration-500"></div>
                        <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-[2rem] p-2 border border-white/10">
                            <div className="pl-6 text-slate-400">
                                <Search size={24} />
                            </div>
                            <input
                                type="text"
                                placeholder={t.searchPlaceholder}
                                className="w-full bg-transparent border-none focus:ring-0 py-4 px-6 text-slate-900 dark:text-white font-bold placeholder-slate-400"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button className="hidden md:flex px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-blue-500/20">
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Filters & Content Section */}
            <div className="container mx-auto px-4 -mt-10 relative z-20">
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 shadow-2xl border border-gray-100 dark:border-white/5 mb-12">
                    <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                        <div className="flex items-center gap-4 py-2 overflow-x-auto no-scrollbar w-full lg:w-3/4">
                            {specialties.map((spec) => (
                                <button
                                    key={spec}
                                    onClick={() => setSelectedSpecialty(spec)}
                                    className={`
                    px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap
                    ${selectedSpecialty === spec
                                            ? "bg-blue-600 text-white shadow-xl shadow-blue-500/20"
                                            : "bg-slate-50 dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"}
                  `}
                                >
                                    {spec === 'All' ? (isEnglish ? 'All' : 'सभी') : (isEnglish ? spec : doctorsData.find(d => d.specialty.EN === spec)?.specialty.HI)}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-4 w-full lg:w-auto border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/5 pt-6 lg:pt-0 lg:pl-8">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{isEnglish ? "Available Now" : "अभी उपलब्ध"}</span>
                                <span className="text-lg font-black text-slate-900 dark:text-white">{filteredDoctors.length} Researchers</span>
                            </div>
                            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600">
                                <Filter size={20} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Doctors Grid */}
                {filteredDoctors.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredDoctors.map((doc) => (
                            <div key={doc.id} className="group bg-white dark:bg-slate-900 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden flex flex-col h-full">
                                {/* Image Section */}
                                <div className="relative aspect-[4/5] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                    <img src={doc.image} alt={doc.name.EN} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                                    {/* Status Overlay */}
                                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-lg border border-white/20">
                                        <div className={`w-2 h-2 rounded-full ${getStatusColor(doc.status)} animate-pulse`}></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">
                                            {isEnglish ? doc.status : t[doc.status.toLowerCase().replace(' ', '')]}
                                        </span>
                                    </div>

                                    {/* Rating Overlay */}
                                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500 shadow-lg text-white">
                                        <Star size={12} fill="currentColor" />
                                        <span className="text-xs font-black">{doc.rating}</span>
                                    </div>

                                    {/* Specialty Badge */}
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="px-4 py-2 bg-blue-600/90 backdrop-blur-md rounded-xl inline-block">
                                            <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">
                                                {isEnglish ? doc.specialty.EN : doc.specialty.HI}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Info Section */}
                                <div className="p-8 flex flex-col flex-1">
                                    <div className="mb-6">
                                        <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                                            {isEnglish ? doc.name.EN : doc.name.HI}
                                        </h3>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                                            {isEnglish ? doc.education.EN : doc.education.HI}
                                        </p>
                                    </div>

                                    <div className="space-y-4 mb-8">
                                        <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                                            <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-blue-500">
                                                <Award size={16} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest opacity-60 leading-none">{t.experience}</p>
                                                <p className="font-black text-sm text-slate-900 dark:text-white">{doc.experience}+ Years</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                                            <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-blue-500">
                                                <Video size={16} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest opacity-60 leading-none">{isEnglish ? "Consultation" : "परामर्श"}</p>
                                                <p className="font-black text-sm text-slate-900 dark:text-white">Video & In-Person</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto space-y-3">
                                        <button className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white shadow-xl flex items-center justify-center gap-3 group/btn">
                                            <Calendar size={16} />
                                            {t.bookNow}
                                        </button>
                                        <button className="w-full py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-gray-100 dark:border-white/5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:border-blue-600 dark:hover:border-blue-500 flex items-center justify-center gap-3">
                                            <UserRound size={16} />
                                            {t.viewProfile}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-white dark:bg-slate-900 rounded-[4rem] shadow-xl border border-gray-100 dark:border-white/5">
                        <div className="w-24 h-24 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-8 text-blue-500">
                            <Stethoscope size={48} />
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">{t.noResults}</h2>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedSpecialty('All'); }}
                            className="font-black text-blue-600 uppercase tracking-widest text-xs hover:underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>

            {/* 4. Trust Banner */}
            <section className="container mx-auto px-4 mt-32">
                <div className="bg-[#0a0f1d] rounded-[4rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -ml-32 -mt-32"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-[100px] -mr-32 -mb-32"></div>

                    <div className="relative z-10 max-w-4xl mx-auto space-y-12">
                        <h2 className="text-4xl md:text-6xl font-black leading-tight">
                            {isEnglish ? "Quality Healthcare is Just a Click Away" : "गुणवत्तापूर्ण स्वास्थ्य सेवा बस एक क्लिक दूर है"}
                        </h2>
                        <div className="flex flex-wrap justify-center gap-12">
                            <div className="text-center">
                                <p className="text-5xl font-black text-blue-500 mb-2">100+</p>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Verified Doctors</p>
                            </div>
                            <div className="text-center">
                                <p className="text-5xl font-black text-blue-500 mb-2">24/7</p>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Medical Support</p>
                            </div>
                            <div className="text-center">
                                <p className="text-5xl font-black text-blue-500 mb-2">99%</p>
                                <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Patient Satisfaction</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Doctors;
