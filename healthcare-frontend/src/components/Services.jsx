import React from 'react';
import { Link } from 'react-router-dom';
import {
    HeartPulse,
    Zap,
    Smile,
    Stethoscope,
    Microscope,
    Scissors,
    Baby,
    Pill,
    Accessibility,
    Home as HomeIcon,
    Calendar,
    PhoneCall,
    Clock,
    ArrowRight,
    ShieldCheck,
    Star,
    Activity,
    Award
} from 'lucide-react';

const Services = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';

    const content = {
        EN: {
            heroTitle: "Our Comprehensive Medical Services",
            heroSub: "Providing world-class healthcare with precision, care, and advanced technology across all specialties.",

            // 1. Emergency
            emergencyTitle: "24/7 Emergency & Trauma",
            emergencyDesc: "Our Level-1 trauma center is equipped for life-saving interventions with a dedicated cardiac and stroke unit.",

            // 2. Specialized Departments
            specialtyTitle: "Specialized Departments",
            specialtyDesc: "Expert care across cardiology, neurology, oncology, and more.",

            // 3. Diagnostic Lab
            diagTitle: "Advanced Diagnostics",
            diagDesc: "High-precision MRI, CT Scans, and robotic pathology for instant, accurate results.",

            // 4. Surgery & Robotics
            surgeryTitle: "Surgery & Robotics",
            surgeryDesc: "Minimally invasive surgeries powered by the latest robotic-assisted surgical systems.",

            // 5. Mother & Child
            maternityTitle: "Mother & Child Care",
            maternityDesc: "Comprehensive maternity, neonatal intensive care (NICU), and pediatric excellence.",

            // 6. Pharmacy & Wellness
            pharmacyTitle: "Pharmacy & Wellness",
            pharmacyDesc: "24/7 in-house pharmacy with express home delivery of medicines and wellness products.",

            // 7. Rehab & Therapy
            rehabTitle: "Rehab & Physiotherapy",
            rehabDesc: "Specialized recovery programs for post-surgery, sports injuries, and stroke rehabilitation.",

            // 8. Home Healthcare
            homeTitle: "Home Healthcare",
            homeDesc: "Bringing hospital-grade care to your doorstep with nursing, doctor visits, and lab tests.",

            // 9. Consultation CTA
            ctaTitle: "Ready to Consult with an Expert?",
            ctaSub: "Book your preferred service online and skip the queue.",
            ctaBtn: "Book Now",

            services: [
                { id: 1, title: "Cardiology", icon: HeartPulse, color: "blue", path: "/services/cardiology" },
                { id: 2, title: "Neurology", icon: Zap, color: "indigo", path: "/services/neurology" },
                { id: 3, title: "Orthopedics", icon: Activity, color: "emerald", path: "/services/orthopedic" },
                { id: 4, title: "Dental", icon: Smile, color: "cyan", path: "/services/dental" },
            ]
        },
        HI: {
            heroTitle: "हमारी व्यापक चिकित्सा सेवाएं",
            heroSub: "सभी विशिष्टताओं में सटीकता, देखभाल और उन्नत तकनीक के साथ विश्व स्तरीय स्वास्थ्य सेवा प्रदान करना।",

            emergencyTitle: "24/7 आपातकालीन और ट्रॉमा",
            emergencyDesc: "हमारा लेवल-1 ट्रॉमा सेंटर समर्पित कार्डिएक और स्ट्रोक यूनिट के साथ जीवन रक्षक हस्तक्षेप के लिए सुसज्जित है।",

            specialtyTitle: "विशिष्ट विभाग",
            specialtyDesc: "कार्डियोलॉजी, न्यूरोलॉजी, ऑन्कोलॉजी और बहुत कुछ में विशेषज्ञ देखभाल।",

            diagTitle: "उन्नत निदान",
            diagDesc: "त्वरित, सटीक परिणामों के लिए उच्च-सटीक एमआरआई, सीटी स्कैन और रोबोटिक पैथोलॉजी।",

            surgeryTitle: "सर्जरी और रोबotics",
            surgeryDesc: "नवीनतम रोबोटिक-सहायता प्राप्त सर्जिकल सिस्टम द्वारा संचालित न्यूनतम इनवेसिव सर्जरी।",

            maternityTitle: "माँ और बच्चे की देखभाल",
            maternityDesc: "व्यापक मातृत्व, नवजात गहन देखभाल (NICU), और बाल रोग उत्कृष्टता।",

            pharmacyTitle: "फार्मेसी और वेलनेस",
            pharmacyDesc: "दवाओं और वेलनेस उत्पादों की एक्सप्रेस होम डिलीवरी के साथ 24/7 इन-हाउस फार्मेसी।",

            rehabTitle: "पुनर्वास और फिजियोथेरेपी",
            rehabDesc: "सर्जरी के बाद, खेल चोटों और स्ट्रोक पुनर्वास के लिए विशेष रिकवरी कार्यक्रम।",

            homeTitle: "होम हेल्थकेयर",
            homeDesc: "नर्सिंग, डॉक्टर विज़िट और लैब टेस्ट के साथ आपके दरवाजे पर अस्पताल-ग्रेड देखभाल लाना।",

            ctaTitle: "एक विशेषज्ञ से परामर्श करने के लिए तैयार हैं?",
            ctaSub: "अपनी पसंदीदा सेवा ऑनलाइन बुक करें और कतार छोड़ें।",
            ctaBtn: "अभी बुक करें",

            services: [
                { id: 1, title: "कार्डियोलॉजी", icon: HeartPulse, color: "blue", path: "/services/cardiology" },
                { id: 2, title: "न्यूरोलॉजी", icon: Zap, color: "indigo", path: "/services/neurology" },
                { id: 3, title: "ऑर्थोपेडिक्स", icon: Activity, color: "emerald", path: "/services/orthopedic" },
                { id: 4, title: "दंत चिकित्सा", icon: Smile, color: "cyan", path: "/services/dental" },
            ]
        }
    };

    const t = content[language];

    return (
        <div className="pt-20 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden pb-20">
            {/* 1. Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-950 text-white overflow-hidden mb-20">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500 rounded-full -mr-40 -mt-40 blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500 rounded-full -ml-40 -mb-40 blur-[120px]"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 mb-8">
                        <ShieldCheck size={18} className="text-blue-400" />
                        <span className="text-xs font-black uppercase tracking-[0.2em]">NABH Accredited Excellence</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto font-medium leading-relaxed opacity-80">
                        {t.heroSub}
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 space-y-32">
                {/* 2. Emergency 24/7 */}
                <section className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-red-600 rounded-[3rem] blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
                        <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-2 border-red-100 dark:border-red-900/30">
                            <img
                                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
                                alt="Emergency"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-red-950/60 to-transparent"></div>
                            <div className="absolute bottom-10 left-10 flex items-center gap-4">
                                <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl animate-pulse">
                                    <PhoneCall size={32} />
                                </div>
                                <div>
                                    <p className="text-white font-black text-2xl">Emergency 108</p>
                                    <p className="text-red-200 text-xs font-bold uppercase tracking-widest">Active 24/7</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div className="w-20 h-2 bg-red-600 rounded-full"></div>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight uppercase tracking-tighter">
                            {t.emergencyTitle}
                        </h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                            {t.emergencyDesc}
                        </p>
                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-white/5">
                                <Clock className="text-red-500 mb-4" size={24} />
                                <h4 className="font-black dark:text-white">Zero Wait Time</h4>
                            </div>
                            <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-white/5">
                                <HeartPulse className="text-red-500 mb-4" size={24} />
                                <h4 className="font-black dark:text-white">Life Support</h4>
                            </div>
                        </div>
                        <Link to="/emergency" className="inline-flex items-center gap-3 px-8 py-4 bg-red-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-black transition-colors shadow-xl group">
                            Explore Emergency Care
                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>
                </section>

                {/* 3. Specialized Departments */}
                <section className="text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight uppercase">
                        {t.specialtyTitle}
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mb-16 max-w-2xl mx-auto">
                        {t.specialtyDesc}
                    </p>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {t.services.map((s) => {
                            const Icon = s.icon;
                            const CardContent = (
                                <>
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto transition-colors bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white`}>
                                        <Icon size={28} />
                                    </div>
                                    <h4 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">{s.title}</h4>
                                    <div className="mt-4 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-xs font-black text-blue-600 uppercase">Learn More</span>
                                        <ArrowRight size={14} className="text-blue-600" />
                                    </div>
                                </>
                            );

                            return s.path ? (
                                <Link key={s.id} to={s.path} className="group p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2 text-center block">
                                    {CardContent}
                                </Link>
                            ) : (
                                <div key={s.id} className="group p-8 bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-white/5 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
                                    {CardContent}
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* 4. Diagnostic Lab */}
                <section className="py-24 bg-slate-950 rounded-[4rem] text-white overflow-hidden relative">
                    <div className="container mx-auto px-12 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2 space-y-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                                    <Microscope size={24} />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-blue-400">Next-Gen Lab</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black leading-tight uppercase tracking-tighter">
                                {t.diagTitle}
                            </h2>
                            <p className="text-xl text-slate-400 font-medium leading-relaxed">
                                {t.diagDesc}
                            </p>
                            <ul className="space-y-4 pt-4">
                                {['3 Tesla MRI', '128 Slice CT', 'Digital X-Ray'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-lg font-bold">
                                        <ShieldCheck className="text-blue-500" size={20} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                            <div className="space-y-4">
                                <img src="https://images.unsplash.com/photo-1581093458391-9f42e551ce97?auto=format&fit=crop&q=80&w=400" className="rounded-3xl h-64 w-full object-cover grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer" alt="Lab 1" />
                                <img src="https://images.unsplash.com/photo-1579154235602-481977685714?auto=format&fit=crop&q=80&w=400" className="rounded-3xl h-48 w-full object-cover" alt="Lab 2" />
                            </div>
                            <div className="space-y-4 pt-12">
                                <img src="https://images.unsplash.com/photo-1582719471384-894fca16e624?auto=format&fit=crop&q=80&w=400" className="rounded-3xl h-48 w-full object-cover" alt="Lab 3" />
                                <img src="https://images.unsplash.com/photo-1576086213369-97a306dca664?auto=format&fit=crop&q=80&w=400" className="rounded-3xl h-64 w-full object-cover" alt="Lab 4" />
                            </div>
                        </div>
                    </div>
                    {/* BG Decor */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600 rounded-full blur-[200px] opacity-10"></div>
                </section>

                {/* 5. Surgery & Robotics */}
                <section className="grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1 space-y-8">
                        <span className="px-5 py-2 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-black uppercase tracking-widest">Global Standards</span>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-[1.1] uppercase tracking-tighter">
                            {t.surgeryTitle}
                        </h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                            {t.surgeryDesc}
                        </p>
                        <div className="flex items-center gap-12 pt-4">
                            <div className="text-center">
                                <p className="text-4xl font-black text-indigo-600">10k+</p>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Robotic Surgeries</p>
                            </div>
                            <div className="w-px h-16 bg-slate-200 dark:bg-slate-800"></div>
                            <div className="text-center">
                                <p className="text-4xl font-black text-indigo-600">99%</p>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-2">Precision Rate</p>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2 relative">
                        <div className="absolute -inset-4 bg-indigo-600/10 rounded-[3rem] blur-xl"></div>
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800"
                                alt="Robotic Surgery"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* 6. Mother & Child */}
                <section className="py-24 bg-pink-50 dark:bg-pink-900/10 rounded-[4rem] px-12">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2 flex justify-center">
                            <div className="w-80 h-80 bg-white dark:bg-pink-600/20 rounded-full border-[1.5rem] border-pink-100 dark:border-pink-900/40 flex items-center justify-center shadow-inner relative">
                                <Baby size={120} className="text-pink-500 animate-bounce" />
                                <div className="absolute top-0 right-0 p-6 bg-white dark:bg-slate-800 rounded-3xl shadow-xl flex items-center gap-3 border border-pink-100 dark:border-white/5">
                                    <Star className="text-amber-400 fill-amber-400" size={20} />
                                    <span className="font-black dark:text-white">Expert Care</span>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                                {t.maternityTitle}
                            </h2>
                            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                {t.maternityDesc}
                            </p>
                            <div className="grid md:grid-cols-2 gap-4">
                                {['LDRP Rooms', 'NICU / PICU', 'Pediatrics 24/7', 'Antenatal Classes'].map((s, i) => (
                                    <div key={i} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-pink-100 dark:border-white/5">
                                        <div className="w-8 h-8 bg-pink-50 dark:bg-pink-900 rounded-lg flex items-center justify-center text-pink-500">
                                            <ShieldCheck size={18} />
                                        </div>
                                        <span className="font-bold dark:text-white">{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. Pharmacy & Wellness */}
                <section className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                            {t.pharmacyTitle}
                        </h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                            {t.pharmacyDesc}
                        </p>
                        <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white flex justify-between items-center group cursor-pointer hover:bg-blue-700 transition-colors">
                            <div>
                                <p className="text-2xl font-black">Order Online</p>
                                <p className="text-sm font-bold opacity-80 uppercase tracking-widest">30 Min Home Delivery</p>
                            </div>
                            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Pill size={28} />
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-[3rem] overflow-hidden border-8 border-white dark:border-slate-900 shadow-2xl">
                            <img src="https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Pharmacy" />
                        </div>
                    </div>
                </section>

                {/* 8. Rehab & Therapy */}
                <section className="p-16 bg-slate-900 rounded-[4rem] text-white overflow-hidden relative">
                    <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight">
                                {t.rehabTitle}
                            </h2>
                            <p className="text-xl text-slate-400 font-medium leading-relaxed">
                                {t.rehabDesc}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                {['Physiotherapy', 'Speech Therapy', 'Occupational Therapy'].map((t, i) => (
                                    <span key={i} className="px-6 py-3 bg-white/10 rounded-2xl font-black text-sm uppercase tracking-widest">{t}</span>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <div className="w-72 h-72 bg-blue-600 rounded-[3rem] flex items-center justify-center relative">
                                <div className="absolute inset-0 bg-blue-600 blur-[60px] opacity-30"></div>
                                <Accessibility size={120} className="text-white relative z-10" />
                            </div>
                        </div>
                    </div>
                    {/* BG Circles */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]"></div>
                </section>

                {/* 9. Home Healthcare */}
                <section className="py-24 border-y border-slate-100 dark:border-white/5">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-[4rem] overflow-hidden group">
                                <img
                                    src="https://images.unsplash.com/photo-1576765608622-06b964741221?auto=format&fit=crop&q=80&w=800"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    alt="Home Health"
                                />
                            </div>
                        </div>
                        <div className="space-y-8 px-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600">
                                    <HomeIcon size={24} />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-emerald-600">Doorstep Care</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                                {t.homeTitle}
                            </h2>
                            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                {t.homeDesc}
                            </p>
                            <button className="px-8 py-5 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors shadow-xl">
                                Schedule a Visit
                            </button>
                        </div>
                    </div>
                </section>

                {/* 10. Consultation CTA */}
                <section className="relative p-12 md:p-24 bg-blue-600 rounded-[4rem] text-center overflow-hidden">
                    {/* BG Decorations */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mt-32 blur-[100px]"></div>
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mb-32 blur-[100px]"></div>

                    <div className="relative z-10 max-w-4xl mx-auto space-y-12">
                        <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                            {t.ctaTitle}
                        </h2>
                        <p className="text-xl text-blue-100 font-medium opacity-80">
                            {t.ctaSub}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                            <button className="px-12 py-6 bg-white text-blue-600 rounded-[2rem] font-black text-lg uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl flex items-center justify-center gap-3">
                                <Calendar size={24} />
                                {t.ctaBtn}
                            </button>
                            <button className="px-12 py-6 bg-blue-700/50 backdrop-blur-md text-white border-2 border-white/20 rounded-[2rem] font-black text-lg uppercase tracking-widest hover:bg-blue-700 transition-colors flex items-center justify-center gap-3">
                                <PhoneCall size={24} />
                                Talk to Reception
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Services;
