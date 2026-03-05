import React, { useState } from 'react';
import {
    Heart,
    Activity,
    ShieldCheck,
    Zap,
    Stethoscope,
    Microscope,
    Award,
    Clock,
    PhoneCall,
    ArrowRight,
    CheckCircle2,
    Star,
    ChevronDown,
    Calendar,
    Waves,
    HeartPulse
} from 'lucide-react';

const Cardiology = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [activeFaq, setActiveFaq] = useState(null);

    const toggleFaq = (i) => setActiveFaq(activeFaq === i ? null : i);

    const content = {
        EN: {
            heroTitle: "World-Class Heart Care Excellence",
            heroSub: "Combining robotic precision with human compassion to deliver superior cardiac outcomes.",

            // 1. Why Our Heart Care?
            whyTitle: "Why Our Heart Care?",
            whyFeatures: [
                { title: "24/7 Cardiac ICU", desc: "Immediate critical care for acute heart conditions.", icon: Clock },
                { title: "Robotic Surgery", desc: "Minimally invasive precision for faster recovery.", icon: Zap },
                { title: "Expert Panel", desc: "Internationally trained cardiac surgeons and specialists.", icon: Award },
                { title: "Post-op Rehab", desc: "Comprehensive recovery plans for long-term health.", icon: HeartPulse },
            ],

            // 2. Procedures & Treatments
            procTitle: "Heart Procedures & Treatments",
            procedures: [
                { name: "Angioplasty & Stenting", desc: "Restoring blood flow in narrowed or blocked arteries." },
                { name: "Heart Bypass Surgery (CABG)", desc: "Creating a new path for blood when arteries are clogged." },
                { name: "Pacemaker Implantation", desc: "Advanced devices to control irregular heart rhythms." },
                { name: "Valvuloplasty", desc: "Repairing or replacing damaged heart valves." },
            ],

            // 3. Advanced Lab & Tech
            techTitle: "State-of-the-Art Cardiac Tech",
            techDesc: "Our diagnostic labs feature the latest imaging technology for pixel-perfect clarity.",
            techItems: ["3D Echocardiography", "Fractional Flow Reserve (FFR)", "Optical Coherence Tomography (OCT)"],

            // 4. Meet Our Heart Specialists
            teamTitle: "Meet Our Heart Specialists",
            team: [
                { name: "Dr. Sarah Miller", role: "Sr. Cardiac Surgeon", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
                { name: "Dr. Kevin Lee", role: "Interventional Cardiologist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin" },
            ],

            // 5. Patient Success Stories
            storyTitle: "Success Stories",
            stories: [
                { name: "Robert Wilson", text: "The emergency cardiac team saved my life. Their precision is unmatched." },
                { name: "Elena Rosa", text: "Post-surgery recovery was smooth thanks to the dedicated cardiac rehab unit." },
            ],

            // 6. Heart Health FAQ
            faqTitle: "Heart Health FAQ",
            faqs: [
                { q: "What are the early signs of a heart attack?", a: "Symptoms include chest pain, shortness of breath, nausea, and pain in the arm or neck." },
                { q: "How long is the recovery after bypass surgery?", a: "Typical recovery takes 6 to 12 weeks, depending on the patient's overall health." },
            ],

            // 7. Cardiac Emergency
            emergencyTitle: "Cardiac Emergency?",
            emergencySub: "Every second counts in heart care. Dial our dedicated heart line.",
            emergencyBtn: "Emergency Heart Line",

            // 8. Consultation CTA
            ctaTitle: "Protect Your Heart Today",
            ctaSub: "Book a comprehensive heart checkup with our experts.",
            ctaBtn: "Book Cardiac Checkup"
        },
        HI: {
            heroTitle: "विश्व स्तरीय हृदय देखभाल उत्कृष्टता",
            heroSub: "बेहतर कार्डिएक परिणाम देने के लिए मानवीय करुणा के साथ रोबोटिक सटीकता का संयोजन।",

            whyTitle: "हमारी हृदय देखभाल क्यों?",
            whyFeatures: [
                { title: "24/7 कार्डिएक ICU", desc: "तीव्र हृदय स्थितियों के लिए तत्काल महत्वपूर्ण देखभाल।", icon: Clock },
                { title: "रोबोटिक सर्जरी", desc: "तेजी से रिकवरी के लिए न्यूनतम इनवेसिव सटीकता।", icon: Zap },
                { title: "विशेषज्ञ पैनल", desc: "अंतरराष्ट्रीय स्तर पर प्रशिक्षित कार्डिएक सर्जन और विशेषज्ञ।", icon: Award },
                { title: "पोस्ट-ऑप रिहैब", desc: "दीर्घकालिक स्वास्थ्य के लिए व्यापक रिकवरी योजनाएं।", icon: HeartPulse },
            ],

            procTitle: "हृदय प्रक्रियाएं और उपचार",
            procedures: [
                { name: "एंजियोप्लास्टी और स्टेंटिंग", desc: "संकुचित या अवरुद्ध धमनियों में रक्त प्रवाह बहाल करना।" },
                { name: "हार्ट बाईपास सर्जरी (CABG)", desc: "धमनियां बंद होने पर रक्त के लिए एक नया रास्ता बनाना।" },
                { name: "पेसमेकर इम्प्लांटेशन", desc: "अनियमित हृदय गति को नियंत्रित करने के लिए उन्नत उपकरण।" },
                { name: "वाल्वुलोप्लास्टी", desc: "क्षतिग्रस्त हृदय वाल्वों की मरम्मत या प्रतिस्थापन।" },
            ],

            techTitle: "अत्याधुनिक कार्डिएक तकनीक",
            techDesc: "हमारी नैदानिक प्रयोगशालाओं में पिक्सेल-परफेक्ट स्पष्टता के लिए नवीनतम इमेजिंग तकनीक है।",
            techItems: ["3D इकोकार्डियोग्राफी", "फ्रैक्शनल फ्लो रिजर्व (FFR)", "ऑप्टिकल कोहेरेंस टोमोग्राफी (OCT)"],

            teamTitle: "हमारे हृदय विशेषज्ञों से मिलें",
            team: [
                { name: "डॉ. सारा मिलर", role: "वरिष्ठ कार्डिएक सर्जन", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
                { name: "डॉ. केविन ली", role: "इंटरवेंशनल कार्डियोलॉजिस्ट", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin" },
            ],

            storyTitle: "सफलता की कहानियां",
            stories: [
                { name: "रॉबर्ट विल्सन", text: "आपातकालीन कार्डिएक टीम ने मेरी जान बचाई। उनकी सटीकता बेजोड़ है।" },
                { name: "एलेना रोजा", text: "समर्पित कार्डिएक रिहैब यूनिट की बदौलत सर्जरी के बाद की रिकवरी सुचारू रही।" },
            ],

            faqTitle: "हृदय स्वास्थ्य FAQ",
            faqs: [
                { q: "हार्ट अटैक के शुरुआती लक्षण क्या हैं?", a: "लक्षणों में सीने में दर्द, सांस की तकलीफ, मतली और हाथ या गर्दन में दर्द शामिल हैं।" },
                { q: "बाईपास सर्जरी के बाद रिकवरी में कितना समय लगता है?", a: "मरीज के समग्र स्वास्थ्य के आधार पर सामान्य रिकवरी में 6 से 12 सप्ताह लगते हैं।" },
            ],

            emergencyTitle: "हृदय आपातकाल?",
            emergencySub: "हृदय की देखभाल में हर सेकंड मायने रखता है। हमारी समर्पित हार्ट लाइन डायल करें।",
            emergencyBtn: "आपातकालीन हार्ट लाइन",

            ctaTitle: "आज ही अपने दिल की रक्षा करें",
            ctaSub: "हमारे विशेषज्ञों के साथ व्यापक हृदय जांच बुक करें।",
            ctaBtn: "कार्डिएक चेकअप बुक करें"
        }
    };

    const t = content[language];

    return (
        <div className="pt-20 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
            {/* 1. Hero Section */}
            <section className="relative py-24 bg-red-600 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full -mr-40 -mt-40 blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-400 rounded-full -ml-40 -mb-40 blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest mb-8 border border-white/20">
                        <Heart size={14} className="animate-pulse fill-white" />
                        <span>Excellence in Cardiology</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1]">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-red-50 max-w-3xl mx-auto font-medium leading-relaxed">
                        {t.heroSub}
                    </p>
                </div>
            </section>

            {/* 2. Why Our Heart Care? */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.whyTitle}</h2>
                    <div className="w-20 h-2 bg-red-600 mx-auto rounded-full"></div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {t.whyFeatures.map((feat, i) => {
                        const Icon = feat.icon;
                        return (
                            <div key={i} className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-white/5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl transition-all group">
                                <div className="w-14 h-14 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center text-red-600 mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                    <Icon size={28} />
                                </div>
                                <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3">{feat.title}</h4>
                                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{feat.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* 3. Procedures & Treatments */}
            <section className="py-24 bg-slate-900 text-white rounded-[4rem] mx-4 overflow-hidden relative">
                <div className="container mx-auto px-12">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight">{t.procTitle}</h2>
                            <div className="space-y-6">
                                {t.procedures.map((proc, i) => (
                                    <div key={i} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                        <h4 className="text-xl font-black mb-2 text-red-400">{proc.name}</h4>
                                        <p className="text-slate-400 font-medium">{proc.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-red-600 rounded-[3rem] blur-[120px] opacity-10 absolute inset-0"></div>
                            <img
                                src="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=800"
                                alt="Surgery"
                                className="rounded-[3rem] shadow-2xl relative z-10"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Advanced Lab & Tech */}
            <section className="py-24 container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2 space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center text-red-600">
                                <Microscope size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-red-600">Next-Gen Cardiac Lab</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{t.techTitle}</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{t.techDesc}</p>
                        <div className="space-y-4">
                            {t.techItems.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-lg font-bold text-slate-700 dark:text-slate-300">
                                    <CheckCircle2 className="text-red-500" size={20} />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-12">
                            <div className="aspect-[3/4] rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Echo" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="aspect-[3/4] rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Scanner" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Meet Our Heart Specialists */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-16">{t.teamTitle}</h2>
                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {t.team.map((member, i) => (
                            <div key={i} className="group p-8 bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl border border-slate-100 dark:border-white/5">
                                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-red-100 dark:border-red-900/30">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{member.name}</h4>
                                <p className="text-red-600 font-bold uppercase tracking-widest text-xs mt-2">{member.role}</p>
                                <button className="mt-8 px-6 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold flex items-center gap-2 mx-auto hover:bg-red-600 dark:hover:bg-red-600 dark:hover:text-white transition-colors">
                                    Book Appointment
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Patient Success Stories */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.storyTitle}</h2>
                    <div className="flex justify-center gap-1 mb-12">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} className="text-amber-400 fill-amber-400" />)}
                    </div>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                    {t.stories.map((story, i) => (
                        <div key={i} className="p-12 bg-white dark:bg-slate-800 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-white/5 relative group">
                            <HeartPulse className="absolute top-10 right-10 text-red-100 dark:text-red-900/20 group-hover:scale-125 transition-transform" size={80} />
                            <p className="text-2xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-8 relative z-10 italic">"{story.text}"</p>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center text-red-600 font-black">
                                    {story.name.charAt(0)}
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white">{story.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. Heart Health FAQ */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.faqTitle}</h2>
                        <div className="w-20 h-2 bg-red-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="space-y-4">
                        {t.faqs.map((faq, i) => (
                            <div key={i} className="rounded-3xl border border-slate-100 dark:border-white/5 overflow-hidden">
                                <button
                                    onClick={() => toggleFaq(i)}
                                    className="w-full flex items-center justify-between p-7 text-left bg-white dark:bg-slate-900"
                                >
                                    <span className="text-lg font-black text-slate-900 dark:text-white">{faq.q}</span>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeFaq === i ? 'bg-red-600 text-white rotate-180' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 rotate-0'}`}>
                                        <ChevronDown size={20} />
                                    </div>
                                </button>
                                {activeFaq === i && (
                                    <div className="px-7 pb-7 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. Cardiac Emergency */}
            <section className="py-24 container mx-auto px-4">
                <div className="p-12 md:p-20 bg-slate-900 rounded-[4rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-[100px]"></div>
                    <div className="relative z-10 space-y-8">
                        <div className="w-20 h-20 bg-red-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-2xl animate-pulse">
                            <PhoneCall size={40} />
                        </div>
                        <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter">{t.emergencyTitle}</h2>
                        <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">{t.emergencySub}</p>
                        <button className="px-12 py-6 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black text-xl uppercase tracking-widest shadow-2xl shadow-red-600/20 transition-all flex items-center justify-center gap-4 mx-auto">
                            <HeartPulse size={28} />
                            {t.emergencyBtn}
                        </button>
                    </div>
                </div>
            </section>

            {/* 9. Instant Consultation CTA */}
            <section className="py-24 text-center">
                <div className="container mx-auto px-4 max-w-4xl space-y-12">
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-tight">
                        {t.ctaTitle}
                    </h2>
                    <p className="text-xl text-slate-600 dark:text-slate-400 font-medium opacity-80">
                        {t.ctaSub}
                    </p>
                    <button className="px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-[2rem] font-black text-xl uppercase tracking-widest flex items-center justify-center gap-4 mx-auto shadow-2xl shadow-blue-600/20 active:scale-95 transition-all">
                        <Calendar size={28} />
                        {t.ctaBtn}
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Cardiology;
