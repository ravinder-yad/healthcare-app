import React, { useState } from 'react';
import {
    Sparkles,
    ShieldCheck,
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
    Zap,
    Smile,
    ZapOff,
    Activity,
    UserCheck
} from 'lucide-react';

const Dental = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [activeFaq, setActiveFaq] = useState(null);

    const toggleFaq = (i) => setActiveFaq(activeFaq === i ? null : i);

    const content = {
        EN: {
            heroTitle: "Smile with Confidence",
            heroSub: "Experience world-class dental care with advanced robotics and painless procedures for a healthier, brighter smile.",

            // 1. Why Our Dental Care?
            whyTitle: "Why Choose Our Dental Care?",
            whyFeatures: [
                { title: "Painless Dentistry", desc: "Advanced anesthesia and laser techniques for a stress-free experience.", icon: Sparkles },
                { title: "Digital Diagnostics", desc: "3D intraoral scanning and AI-driven cavity detection.", icon: Microscope },
                { title: "Expert Orthodontics", desc: "Specialized care for braces, aligners, and bite correction.", icon: UserCheck },
                { title: "24/7 Dental Trauma", desc: "Immediate care for tooth fractures and sudden oral pain.", icon: Clock },
            ],

            // 2. Procedures & Treatments
            procTitle: "Dental Procedures & Treatments",
            procedures: [
                { name: "Dental Implants", desc: "Premium titanium implants with lifetime durability." },
                { name: "Invisalign & Braces", desc: "Invisible aligners and decorative braces for perfect alignment." },
                { name: "Teeth Whitening", desc: "Advanced laser whitening for instant 8-shade brighter results." },
                { name: "Root Canal Treatment", desc: "Microscope-enhanced painless endodontic procedures." },
            ],

            // 3. Lab & Tech
            techTitle: "Advanced Oral Lab & Tech",
            techDesc: "Our in-house digital dental lab ensures precision crowns and bridges in record time.",
            techItems: ["Intraoral 3D Scanners", "CBCT High-Resolution Imaging", "CAD/CAM Digital Lab"],

            // 4. Specialists
            teamTitle: "Our Smile Experts",
            team: [
                { name: "Dr. James Carter", role: "Sr. Implantologist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
                { name: "Dr. Elena Vance", role: "Cosmetic Dentist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" },
            ],

            // 5. Success Stories
            storyTitle: "Confidence Restored",
            stories: [
                { name: "Emily Watson", text: "My dental implants look and feel so natural. I can finally smile and eat without worry!" },
                { name: "Rahul Kapoor", text: "The painless root canal was exactly as promised. Replaced my fear with trust." },
            ],

            // 6. FAQ
            faqTitle: "Dental FAQ",
            faqs: [
                { q: "Is teeth whitening safe for enamel?", a: "Yes, our advanced laser whitening is non-invasive and uses pH-balanced gels to protect your enamel while delivering bright results." },
                { q: "How often should I visit the dentist?", a: "We recommend a professional cleaning and checkup every 6 months to maintain optimal oral health and prevent decay." },
            ],

            // 7. Dental Emergency
            emergencyTitle: "Sudden Dental Pain?",
            emergencySub: "Toothache, broken tooth, or swelling? Our emergency dental team is available 24/7.",
            emergencyBtn: "Emergency Dental Line",

            // 8. Consultation CTA
            ctaTitle: "Begin Your Smile Transformation",
            ctaSub: "Schedule a comprehensive dental assessment with our top specialists today.",
            ctaBtn: "Book Dental Appointment"
        },
        HI: {
            heroTitle: "आत्मविश्वास के साथ मुस्कुराएं",
            heroSub: "एक स्वस्थ, उज्जवल मुस्कान के लिए उन्नत रोबोटिक्स और दर्द रहित प्रक्रियाओं के साथ विश्व स्तरीय दंत चिकित्सा का अनुभव करें।",

            whyTitle: "हमारी दंत चिकित्सा क्यों चुनें?",
            whyFeatures: [
                { title: "दर्द रहित दंत चिकित्सा", desc: "तनाव मुक्त अनुभव के लिए उन्नत एनेस्थीसिया और लेजर तकनीक।", icon: Sparkles },
                { title: "डिजिटल निदान", desc: "3D इंट्राओरल स्कैनिंग और AI-संचालित कैविटी डिटेक्शन।", icon: Microscope },
                { title: "विशेषज्ञ ऑर्थोडोंटिक्स", desc: "ब्रेसेस, एलाइनर्स और बाइट सुधार के लिए विशेष देखभाल।", icon: UserCheck },
                { title: "24/7 डेंटल ट्रॉमा", desc: "दांत टूटने और अचानक मौखिक दर्द के लिए तत्काल देखभाल।", icon: Clock },
            ],

            procTitle: "दंत चिकित्सा प्रक्रियाएं और उपचार",
            procedures: [
                { name: "डेंटल इम्प्लांट्स", desc: "आजीवन स्थायित्व के साथ प्रीमियम टाइटेनियम इम्प्लांट्स।" },
                { name: "इनविज़लाइन और ब्रेसेस", desc: "सही संरेखण के लिए अदृश्य एलाइनर्स और सजावटी ब्रेसेस।" },
                { name: "दांतों की सफेदी (Whitening)", desc: "तत्काल 8-शेड उज्जवल परिणामों के लिए उन्नत लेजर व्हाइटनिंग।" },
                { name: "रूट कैनाल उपचार", desc: "माइक्रोस्कोप-संवर्धित दर्द रहित एंडोडोंटिक प्रक्रियाएं।" },
            ],

            techTitle: "उन्नत ओरल लैब और तकनीक",
            techDesc: "हमारी इन-हाउस डिजिटल डेंटल लैब रिकॉर्ड समय में सटीक क्राउन और ब्रिज सुनिश्चित करती है।",
            techItems: ["इंट्राओरल 3D स्कैनर्स", "CBCT हाई-रिज़ॉल्यूशन इमेजिंग", "CAD/CAM डिजिटल लैब"],

            teamTitle: "हमारे स्माइल विशेषज्ञ",
            team: [
                { name: "डॉ. जेम्स कार्टर", role: "वरिष्ठ इम्प्लांटोलॉजिस्ट", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
                { name: "डॉ. ऐलेना वेंस", role: "कॉस्मेटिक डेंटिस्ट", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" },
            ],

            storyTitle: "आत्मविश्वास की वापसी",
            stories: [
                { name: "एमिली वाटसन", text: "मेरे डेंटल इम्प्लांट्स बहुत ही स्वाभाविक दिखते और महसूस होते हैं। मैं आखिरकार बिना किसी चिंता के मुस्कुरा सकती हूं और खा सकती हूं!" },
                { name: "राहुल कपूर", text: "दर्द रहित रूट कैनाल बिल्कुल वैसा ही था जैसा वादा किया गया था। मेरे डर को विश्वास में बदल दिया।" },
            ],

            faqTitle: "दंत चिकित्सा FAQ",
            faqs: [
                { q: "क्या दांतों की सफेदी इनेमल के लिए सुरक्षित है?", a: "हाँ, हमारी उन्नत लेजर व्हाइटनिंग गैर-इनवेसिव है और उज्जवल परिणाम देते समय आपके इनेमल की रक्षा के लिए pH-संतुलित जैल का उपयोग करती है।" },
                { q: "मुझे कितनी बार दंत चिकित्सक के पास जाना चाहिए?", a: "हम इष्टतम मौखिक स्वास्थ्य बनाए रखने और क्षय को रोकने के लिए हर 6 महीने में पेशेवर सफाई और चेकअप की सलाह देते हैं।" },
            ],

            emergencyTitle: "अचानक दांत दर्द?",
            emergencySub: "दांत दर्द, टूटा हुआ दांत, या सूजन? हमारी आपातकालीन डेंटल टीम 24/7 उपलब्ध है।",
            emergencyBtn: "इमरजेंसी डेंटल लाइन",

            ctaTitle: "अपनी मुस्कान परिवर्तन शुरू करें",
            ctaSub: "आज ही हमारे शीर्ष विशेषज्ञों के साथ व्यापक दंत मूल्यांकन निर्धारित करें।",
            ctaBtn: "डेंटल अपॉइंटमेंट बुक करें"
        }
    };

    const t = content[language];

    return (
        <div className="pt-20 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
            {/* 1. Hero Section */}
            <section className="relative py-24 bg-cyan-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-400 rounded-full -mr-40 -mt-40 blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-400 rounded-full -ml-40 -mb-40 blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest mb-8 border border-white/20">
                        <Smile size={14} className="animate-bounce" />
                        <span>Center for Oral Excellence</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1]">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-cyan-100 max-w-3xl mx-auto font-medium leading-relaxed">
                        {t.heroSub}
                    </p>
                </div>
            </section>

            {/* 2. Why Our Dental Care? */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.whyTitle}</h2>
                    <div className="w-20 h-2 bg-cyan-600 mx-auto rounded-full"></div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {t.whyFeatures.map((feat, i) => {
                        const Icon = feat.icon;
                        return (
                            <div key={i} className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-white/5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl transition-all group">
                                <div className="w-14 h-14 bg-cyan-100 dark:bg-cyan-900/30 rounded-2xl flex items-center justify-center text-cyan-600 mb-6 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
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
            <section className="py-24 bg-slate-950 text-white rounded-[4rem] mx-4 overflow-hidden relative">
                <div className="container mx-auto px-12">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight">{t.procTitle}</h2>
                            <div className="space-y-6">
                                {t.procedures.map((proc, i) => (
                                    <div key={i} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                        <h4 className="text-xl font-black mb-2 text-cyan-400">{proc.name}</h4>
                                        <p className="text-slate-400 font-medium">{proc.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-cyan-600 rounded-[3rem] blur-[120px] opacity-10 absolute inset-0"></div>
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
                                alt="Dental Surgery"
                                className="rounded-[3rem] shadow-2xl relative z-10"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Advanced Lab & Tech */}
            <section className="py-24 container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
                        <div className="flex items-center gap-3 justify-center lg:justify-start">
                            <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center text-cyan-600">
                                <Microscope size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-cyan-600">High-Tech Oral Care</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{t.techTitle}</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{t.techDesc}</p>
                        <div className="space-y-4">
                            {t.techItems.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-lg font-bold text-slate-700 dark:text-slate-300">
                                    <CheckCircle2 className="text-cyan-500" size={20} />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                                <img src="https://images.unsplash.com/photo-1593113598332-902b45287515?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Dental Tech 1" />
                            </div>
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl mt-12">
                                <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Dental Tech 2" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Meet Our Smile Experts */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-16">{t.teamTitle}</h2>
                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {t.team.map((member, i) => (
                            <div key={i} className="group p-8 bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl border border-slate-100 dark:border-white/5 mx-4">
                                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-cyan-100 dark:border-cyan-900/30">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{member.name}</h4>
                                <p className="text-cyan-600 font-bold uppercase tracking-widest text-xs mt-2">{member.role}</p>
                                <button className="mt-8 px-6 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold flex items-center gap-2 mx-auto hover:bg-cyan-600 dark:hover:bg-cyan-600 dark:hover:text-white transition-colors">
                                    Book Smile Visit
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
                            <Smile className="absolute top-10 right-10 text-cyan-100 dark:text-cyan-900/20 group-hover:scale-125 transition-transform" size={80} />
                            <p className="text-2xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-8 relative z-10 italic">"{story.text}"</p>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-full flex items-center justify-center text-cyan-600 font-black">
                                    {story.name.charAt(0)}
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white">{story.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. Dental FAQ */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.faqTitle}</h2>
                        <div className="w-20 h-2 bg-cyan-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="space-y-4">
                        {t.faqs.map((faq, i) => (
                            <div key={i} className="rounded-3xl border border-slate-100 dark:border-white/5 overflow-hidden">
                                <button
                                    onClick={() => toggleFaq(i)}
                                    className="w-full flex items-center justify-between p-7 text-left bg-white dark:bg-slate-900"
                                >
                                    <span className="text-lg font-black text-slate-900 dark:text-white">{faq.q}</span>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeFaq === i ? 'bg-cyan-600 text-white rotate-180' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 rotate-0'}`}>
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

            {/* 8. Dental Emergency Line */}
            <section className="py-24 container mx-auto px-4">
                <div className="p-12 md:p-20 bg-cyan-950 rounded-[4rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-[100px]"></div>
                    <div className="relative z-10 space-y-8">
                        <div className="w-20 h-20 bg-cyan-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-2xl animate-pulse">
                            <PhoneCall size={40} />
                        </div>
                        <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter">{t.emergencyTitle}</h2>
                        <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">{t.emergencySub}</p>
                        <button className="px-12 py-6 bg-cyan-600 hover:bg-cyan-700 text-white rounded-2xl font-black text-xl uppercase tracking-widest shadow-2xl shadow-cyan-600/20 transition-all flex items-center justify-center gap-4 mx-auto">
                            <Smile size={28} />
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
                    <button className="px-12 py-6 bg-cyan-600 hover:bg-cyan-700 text-white rounded-[2rem] font-black text-xl uppercase tracking-widest flex items-center justify-center gap-4 mx-auto shadow-2xl shadow-cyan-600/20 active:scale-95 transition-all">
                        <Calendar size={28} />
                        {t.ctaBtn}
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Dental;
