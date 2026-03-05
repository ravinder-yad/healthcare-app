import React, { useState } from 'react';
import {
    AlertCircle,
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
    Activity,
    HeartPulse,
    Navigation as NavigationIcon,
    MapPin,
    Siren,
    LifeBuoy
} from 'lucide-react';

const Emergency = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [activeFaq, setActiveFaq] = useState(null);

    const toggleFaq = (i) => setActiveFaq(activeFaq === i ? null : i);

    const content = {
        EN: {
            heroTitle: "Minutes Matter, Every Second Counts",
            heroSub: "Experience India's most advanced Level-1 Trauma Center with 24/7 immediate surgical intervention and critical care excellence.",

            // 1. Trauma Center
            traumaTitle: "Level-1 Trauma Excellence",
            traumaFeatures: [
                { title: "24/7 Surgery", desc: "Neuro and Cardiac surgeons on-site 24/7 for zero-delay intervention.", icon: Siren },
                { title: "Rapid Triage", desc: "A.I. powered triage system ensuring critical patients are seen first.", icon: Activity },
                { title: "ICU Backup", desc: "Dedicated 50-bed high-tech ICU specifically for trauma patients.", icon: ShieldCheck },
                { title: "Blood Bank", desc: "Rare blood group availability and massive transfusion protocol.", icon: HeartPulse },
            ],

            // 2. Services
            servTitle: "Emergency & Critical Services",
            services: [
                { name: "Cardiac ER", desc: "Immediate primary angioplasty for heart attack patients (Golden Hour)." },
                { name: "Stroke Unit", desc: "Rapid thrombolysis & mechanical thrombectomy for acute strokes." },
                { name: "Neuro Trauma", desc: "Advanced neuro-monitoring and immediate brain surgery capability." },
                { name: "Medical Poisoning", desc: "Specialized toxicology department for chemical/drug emergencies." },
            ],

            // 3. ALS tech
            techTitle: "Advanced Life Support (ALS)",
            techDesc: "Our ambulances are 'Hospitals on Wheels' equipped with ventilators and monitoring tech.",
            techItems: ["G.P.S. Tracked Fleet", "On-board Ventilator & Defibrillator", "Air-Ambulance (Helicopter) Service"],

            // 4. Team
            teamTitle: "Our Trauma Warriors",
            team: [
                { name: "Dr. Vikram Seth", role: "Head of Emergency Medicine", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram" },
                { name: "Dr. Ananya Roy", role: "Sr. Trauma Surgeon", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya" },
            ],

            // 5. First Aid
            firstAidTitle: "First Aid & Rapid Response",
            firstAidSteps: [
                { step: "1", title: "Check Pulse", desc: "Ensure the airway is clear and check for breathing/pulse." },
                { step: "2", title: "Stop Bleeding", desc: "Apply firm pressure to any visible wounds with clean cloth." },
                { step: "3", title: "Keep Stable", desc: "Do not move the patient in case of potential neck/spine injury." },
                { step: "4", title: "Dial 108", desc: "Call for professional help immediately while performing basic care." }
            ],

            // 6. FAQ
            faqTitle: "Emergency & Triage FAQ",
            faqs: [
                { q: "What is the triage system?", a: "Triage is the process of determining the priority of patients' treatments based on the severity of their condition. It ensures life-threatening cases are treated immediately." },
                { q: "Does insurance cover emergency treatments?", a: "Yes, we accept major insurance providers for emergency stability treatments. Our billing desk assists with the process 24/7." },
            ],

            // 7. Crisis Hotline
            crisisTitle: "Crisis Hotline Directory",
            crisisSub: "Stay calm. Tap below to call immediately.",
            contacts: [
                { name: "Ambulance", number: "108", color: "red" },
                { name: "Hospital ER", number: "+91 99999 00000", color: "indigo" },
                { name: "Police", number: "100", color: "blue" },
            ],

            // 8. Reach Now
            reachTitle: "Locate Our ER Gate",
            reachSub: "Get live navigation to the nearest emergency entrance.",
            reachBtn: "Get Directions Now"
        },
        HI: {
            heroTitle: "मिनट मायने रखते हैं, हर सेकंड कीमती है",
            heroSub: "भारत के सबसे उन्नत लेवल-1 ट्रॉमा सेंटर का अनुभव करें जहाँ 24/7 तत्काल सर्जिकल हस्तक्षेप और क्रिटिकल केयर उत्कृष्टता उपलब्ध है।",

            traumaTitle: "लेवल-1 ट्रॉमा उत्कृष्टता",
            traumaFeatures: [
                { title: "24/7 सर्जरी", desc: "न्यूरो और कार्डियाक सर्जन जीरो-डेले हस्तक्षेप के लिए ऑन-साइट उपलब्ध।", icon: Siren },
                { title: "तेजी से ट्राइएज", desc: "AI-संचालित ट्राइएज सिस्टम यह सुनिश्चित करता है कि गंभीर रोगियों को पहले देखा जाए।", icon: Activity },
                { title: "ICU बैकअप", desc: "विशेष रूप से ट्रॉमा रोगियों के लिए समर्पित 50-बेड हाई-टेक ICU।", icon: ShieldCheck },
                { title: "ब्लड बैंक", desc: "दुर्लभ रक्त समूहों की उपलब्धता और व्यापक आधान प्रोटोकॉल।", icon: HeartPulse },
            ],

            servTitle: "आपातकालीन और महत्वपूर्ण सेवाएं",
            services: [
                { name: "कार्डियाक ER", desc: "दिल के दौरे के रोगियों के लिए तत्काल प्राथमिक एंजियोप्लास्टी (गोल्डन आवर)।" },
                { name: "स्ट्रोक यूनिट", desc: "तीव्र स्ट्रोक के लिए तेजी से थ्रोम्बोलिसिस और मैकेनिकल थ्रोम्बेक्टोमी।" },
                { name: "न्यूरो ट्रॉमा", desc: "उन्नत न्यूरो-मॉनिटरिंग और तत्काल मस्तिष्क सर्जरी की क्षमता।" },
                { name: "मेडिकल पॉइजनिंग", desc: "रासायनिक/दवा आपात स्थितियों के लिए विशेष विष विज्ञान विभाग।" },
            ],

            techTitle: "उन्नत जीवन सहायता (ALS)",
            techDesc: "हमारी एम्बुलेंस 'पहियों पर अस्पताल' हैं जो वेंटिलेटर और मॉनिटरिंग तकनीक से लैस हैं।",
            techItems: ["GPS ट्रैक्ड बेड़ा", "ऑन-बोर्ड वेंटिलेटर और डिफिब्रिलेटर", "एयर-एम्बुलेंस (हेलीकॉप्टर) सेवा"],

            teamTitle: "हमारे ट्रॉमा योद्धा",
            team: [
                { name: "डॉ. विक्रम सेठ", role: "आपातकालीन चिकित्सा प्रमुख", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram" },
                { name: "डॉ. अनन्या रॉय", role: "वरिष्ठ ट्रॉमा सर्जन", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya" },
            ],

            firstAidTitle: "प्राथमिक चिकित्सा और त्वरित प्रतिक्रिया",
            firstAidSteps: [
                { step: "१", title: "पल्स चेक करें", desc: "सुनिश्चित करें कि वायुमार्ग साफ है और सांस/पल्स की जांच करें।" },
                { step: "२", title: "रक्तस्राव रोकें", desc: "साफ कपड़े से किसी भी दृश्य घाव पर मजबूती से दबाव डालें।" },
                { step: "३", title: "स्थिर रखें", desc: "संभावित गर्दन/रीढ़ की हड्डी की चोट के मामले में रोगी को न हिलाएं।" },
                { step: "४", title: "108 डायल करें", desc: "बुनियादी देखभाल करते समय तुरंत पेशेवर मदद के लिए कॉल करें।" }
            ],

            faqTitle: "आपातकालीन और ट्राइएज FAQ",
            faqs: [
                { q: "ट्राइएज सिस्टम क्या है?", a: "ट्राइएज रोगी के स्थिति की गंभीरता के आधार पर उनके उपचार की प्राथमिकता निर्धारित करने की प्रक्रिया है।" },
                { q: "क्या बीमा से आपातकालीन उपचार कवर होता है?", a: "हाँ, हम आपातकालीन स्थिरता उपचार के लिए प्रमुख बीमा प्रदाताओं को स्वीकार करते हैं।" },
            ],

            crisisTitle: "संकट हॉटलाइन निर्देशिका",
            crisisSub: "शांत रहें। तुरंत कॉल करने के लिए नीचे टैप करें।",
            contacts: [
                { name: "एम्बुलेंस", number: "108", color: "red" },
                { name: "अस्पताल ER", number: "+91 99999 00000", color: "indigo" },
                { name: "पुलिस", number: "100", color: "blue" },
            ],

            reachTitle: "हमारे ER गेट का पता लगाएं",
            reachSub: "निकटतम आपातकालीन प्रवेश द्वार के लिए लाइव नेविगेशन प्राप्त करें।",
            reachBtn: "अभी दिशा-निर्देश प्राप्त करें"
        }
    };

    const t = content[language];

    return (
        <div className="pt-20 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
            {/* 1. Hero Section */}
            <section className="relative py-24 bg-red-900 text-white overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600 rounded-full -mr-40 -mt-40 blur-[150px] animate-pulse opacity-30"></div>
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-600 rounded-full -ml-40 -mb-40 blur-[120px] opacity-20"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-widest mb-8 border border-white/20 animate-bounce">
                        <AlertCircle size={14} />
                        <span>Minutes Matter • 24/7 Active</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1]">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto font-medium leading-relaxed opacity-90">
                        {t.heroSub}
                    </p>
                </div>
            </section>

            {/* 2. Trauma Center Features */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.traumaTitle}</h2>
                    <div className="w-20 h-2 bg-red-600 mx-auto rounded-full"></div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {t.traumaFeatures.map((feat, i) => {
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

            {/* 3. Emergency & Critical Services */}
            <section className="py-24 bg-slate-950 text-white rounded-[4rem] mx-4 overflow-hidden relative">
                <div className="container mx-auto px-12">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight">{t.servTitle}</h2>
                            <div className="space-y-6">
                                {t.services.map((proc, i) => (
                                    <div key={i} className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-colors group">
                                        <h4 className="text-xl font-black mb-2 text-red-400 group-hover:text-red-500">{proc.name}</h4>
                                        <p className="text-slate-400 font-medium">{proc.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-red-600 rounded-[3rem] blur-[120px] opacity-10 absolute inset-0"></div>
                            <img
                                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800"
                                alt="Emergency ER"
                                className="rounded-[3rem] shadow-2xl relative z-10 border border-white/10"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Advanced ALS tech */}
            <section className="py-24 container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
                        <div className="flex items-center gap-3 justify-center lg:justify-start">
                            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center text-red-600 font-black">
                                ALS
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-red-600 underline">Mobile Critical Care</span>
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
                    <div className="lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl skew-y-3">
                                <img src="https://images.unsplash.com/photo-1587350859728-117699f4a7c4?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Ambulance" />
                            </div>
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl -mt-12 -skew-y-3">
                                <img src="https://images.unsplash.com/photo-1542884748-2b87b36c6b90?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Air Ambulance" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Meet Our Team */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-16">{t.teamTitle}</h2>
                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {t.team.map((member, i) => (
                            <div key={i} className="group p-8 bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl border border-slate-100 dark:border-white/5 mx-4">
                                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-red-100 dark:border-red-900/30">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{member.name}</h4>
                                <p className="text-red-600 font-bold uppercase tracking-widest text-xs mt-2">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. First Aid Guide */}
            <section className="py-24 container mx-auto px-4 max-w-5xl">
                <h2 className="text-3xl md:text-5xl font-black text-center text-slate-900 dark:text-white uppercase tracking-tight mb-16">{t.firstAidTitle}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {t.firstAidSteps.map((s, i) => (
                        <div key={i} className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-white/5 relative group hover:bg-slate-900 hover:text-white dark:hover:bg-red-600 transition-all duration-300">
                            <span className="absolute -top-4 -left-4 w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-lg">{s.step}</span>
                            <h4 className="text-xl font-black mb-4 uppercase mt-4 tracking-tight">{s.title}</h4>
                            <p className="text-slate-500 dark:text-slate-400 font-medium group-hover:text-red-100 transition-colors leading-relaxed">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. Emergency FAQ */}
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

            {/* 8. Crisis Hotline Directory */}
            <section className="py-24 container mx-auto px-4">
                <div className="p-12 md:p-20 bg-slate-950 rounded-[4rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-[100px]"></div>
                    <div className="relative z-10 space-y-12">
                        <div>
                            <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">{t.crisisTitle}</h2>
                            <p className="text-xl text-slate-400 font-medium">{t.crisisSub}</p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-6">
                            {t.contacts.map((c, i) => (
                                <button key={i} className={`px-10 py-6 bg-white/5 hover:bg-white/10 border-2 border-white/10 hover:border-white/20 rounded-3xl transition-all group flex items-center gap-6`}>
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white font-black text-2xl animate-pulse shadow-lg ${c.color === 'red' ? 'bg-red-600' : c.color === 'indigo' ? 'bg-indigo-600' : 'bg-blue-600'}`}>
                                        <PhoneCall size={28} />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">{c.name}</p>
                                        <p className="text-2xl font-black text-white group-hover:text-red-500 transition-colors uppercase">{c.number}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 9. Instant Reach / Directions */}
            <section className="py-24 text-center">
                <div className="container mx-auto px-4 max-w-4xl space-y-12">
                    <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-3xl flex items-center justify-center text-red-600 mx-auto animate-bounce">
                        <MapPin size={48} />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-tight">
                        {t.reachTitle}
                    </h2>
                    <p className="text-xl text-slate-600 dark:text-slate-400 font-medium opacity-80">
                        {t.reachSub}
                    </p>
                    <div className="w-full h-80 bg-slate-100 dark:bg-slate-900 rounded-[3rem] border border-slate-200 dark:border-white/10 flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer">
                        <div className="flex flex-col items-center gap-4">
                            <NavigationIcon size={40} className="text-red-600 animate-slide-up" />
                            <span className="font-black text-slate-400 text-sm uppercase tracking-widest tracking-widest">Map View - Hospital ER Gate</span>
                        </div>
                    </div>
                    <button className="px-12 py-6 bg-red-600 hover:bg-black dark:hover:bg-white dark:hover:text-black text-white rounded-[2rem] font-black text-xl uppercase tracking-widest flex items-center justify-center gap-4 mx-auto shadow-2xl shadow-red-600/20 active:scale-95 transition-all">
                        <NavigationIcon size={28} />
                        {t.reachBtn}
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Emergency;
