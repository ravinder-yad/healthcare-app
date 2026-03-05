import React, { useState } from 'react';
import {
    Activity,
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
    Accessibility,
    Scissors,
    Zap,
    Dna
} from 'lucide-react';

const Orthopedic = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [activeFaq, setActiveFaq] = useState(null);

    const toggleFaq = (i) => setActiveFaq(activeFaq === i ? null : i);

    const content = {
        EN: {
            heroTitle: "Relieve Pain, Restore Motion",
            heroSub: "Combining robotic precision with compassionate care to help you get back to the life you love.",

            // 1. Why Our Orthopedics?
            whyTitle: "World-Class Bone & Joint Care",
            whyFeatures: [
                { title: "Robotic Surgery", desc: "Precision-guided joint replacements for faster recovery.", icon: Zap },
                { title: "24/7 Trauma Care", desc: "Immediate expert response for fractures and accidents.", icon: Clock },
                { title: "Sports Medicine", desc: "Specialized care for athletes and active lifestyles.", icon: Activity },
                { title: "Advanced Rehab", desc: "Personalized physiotherapy for long-term mobility.", icon: Accessibility },
            ],

            // 2. Procedures & Treatments
            procTitle: "Orthopedic Procedures & Treatments",
            procedures: [
                { name: "Total Knee Replacement", desc: "Advanced robotic-assisted surgery for severe arthritis." },
                { name: "Arthroplasty & Hip Repair", desc: "Comprehensive solutions for hip pain and mobility." },
                { name: "Arthroscopic Surgery", desc: "Minimally invasive keyhole surgery for joint repairs." },
                { name: "Spine & Disc Treatment", desc: "Specialized care for chronic back pain and disc issues." },
            ],

            // 3. Lab & Tech
            techTitle: "Cutting-Edge Ortho Technology",
            techDesc: "We use the latest diagnostic and surgical tools to ensure the highest success rates.",
            techItems: ["Mako SmartRobotics™ System", "Digital X-Ray & High-Speed CT", "3D Motion Analysis Lab"],

            // 4. Specialists
            teamTitle: "Our Orthopedic Experts",
            team: [
                { name: "Dr. Robert Wilson", role: "Sr. Orthopedic Surgeon", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert" },
                { name: "Dr. Sarah Miller", role: "Sports Injury Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
            ],

            // 5. Success Stories
            storyTitle: "Movement Multiplied",
            stories: [
                { name: "Michael Chen", text: "Two months after my knee replacement, I'm back on the hiking trails. Life-changing!" },
                { name: "Priya Verma", text: "The trauma team saved my leg after a major accident. I can't thank them enough." },
            ],

            // 6. FAQ
            faqTitle: "Orthopedic FAQ",
            faqs: [
                { q: "How long is recovery after joint replacement?", a: "Most patients start walking with assistance within 24 hours. Full recovery typically takes 6-12 weeks depending on the procedure." },
                { q: "Do you offer non-surgical treatments?", a: "Yes, we prioritize non-invasive options like targeted physiotherapy and advanced injections before considering surgery." },
            ],

            // 7. Ortho Emergency
            emergencyTitle: "Acute Ortho Trauma?",
            emergencySub: "Fractures, dislocations, or severe pain? Our emergency trauma team is ready 24/7.",
            emergencyBtn: "Emergency Trauma Line",

            // 8. Consultation CTA
            ctaTitle: "Stronger Bones, Better Life",
            ctaSub: "Schedule your orthopedic assessment with our top specialists today.",
            ctaBtn: "Book Ortho Appointment"
        },
        HI: {
            heroTitle: "दर्द से राहत, गति की बहाली",
            heroSub: "रोबोटिक सटीकता और करुणामय देखभाल को मिलाकर आपको उस जीवन में वापस लाने में मदद करना जिसे आप प्यार करते हैं।",

            whyTitle: "विश्व स्तरीय हड्डी और जोड़ देखभाल",
            whyFeatures: [
                { title: "रोबोटिक सर्जरी", desc: "तेजी से रिकवरी के लिए सटीक-निर्देशित जोड़ प्रतिस्थापन।", icon: Zap },
                { title: "24/7 ट्रॉमा केयर", desc: "फ्रैक्चर और दुर्घटनाओं के लिए तत्काल विशेषज्ञ प्रतिक्रिया।", icon: Clock },
                { title: "स्पोर्ट्स मेडिसिन", desc: "एथलीटों और सक्रिय जीवनशैली के लिए विशेष देखभाल।", icon: Activity },
                { title: "उन्नत रिहैब", desc: "दीर्घकालिक गतिशीलता के लिए व्यक्तिगत फिजियोथेरेपी।", icon: Accessibility },
            ],

            procTitle: "ऑर्थोपेडिक प्रक्रियाएं और उपचार",
            procedures: [
                { name: "टोटल नी रिप्लेसमेंट", desc: "गंभीर गठिया के लिए उन्नत रोबोटिक-सहायता प्राप्त सर्जरी।" },
                { name: "आर्थ्रोप्लास्टी और हिप रिपेयर", desc: "कूल्हे के दर्द और गतिशीलता के लिए व्यापक समाधान।" },
                { name: "आर्थ्रोस्कोपिक सर्जरी", desc: "जोड़ मरम्मत के लिए न्यूनतम इनवेसिव कीहोल सर्जरी।" },
                { name: "रीढ़ और डिस्क उपचार", desc: "पुरानी पीठ दर्द और डिस्क समस्याओं के लिए विशेष देखभाल।" },
            ],

            techTitle: "अत्याधुनिक ऑर्थो तकनीक",
            techDesc: "हम उच्चतम सफलता दर सुनिश्चित करने के लिए नवीनतम नैदानिक और सर्जिकल उपकरणों का उपयोग करते हैं।",
            techItems: ["Mako SmartRobotics™ सिस्टम", "डिजिटल एक्स-रे और हाई-स्पीड सीटी", "3D मोशन एनालिसिस लैब"],

            teamTitle: "हमारे ऑर्थोपेडिक विशेषज्ञ",
            team: [
                { name: "डॉ. रॉबर्ट विल्सन", role: "वरिष्ठ ऑर्थोपेडिक सर्जन", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert" },
                { name: "डॉ. सारा मिलर", role: "खेल चोट विशेषज्ञ", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
            ],

            storyTitle: "गतिशीलता की वापसी",
            stories: [
                { name: "माइकल चेन", text: "मेरे घुटने के प्रत्यारोपण के दो महीने बाद, मैं फिर से लंबी पैदल यात्रा कर रहा हूँ। जीवन बदलने वाला अनुभव!" },
                { name: "प्रिया वर्मा", text: "ट्रॉमा टीम ने एक बड़ी दुर्घटना के बाद मेरा पैर बचा लिया। मैं उनका जितना भी शुक्रिया अदा करूँ कम है।" },
            ],

            faqTitle: "ऑर्थोपेडिक FAQ",
            faqs: [
                { q: "जोड़ प्रतिस्थापन के बाद रिकवरी में कितना समय लगता है?", a: "अधिकांश मरीज़ 24 घंटों के भीतर सहायता के साथ चलना शुरू कर देते हैं। पूर्ण रिकवरी में आमतौर पर 6-12 सप्ताह लगते हैं।" },
                { q: "क्या आप गैर-सर्जिकल उपचार प्रदान करते हैं?", a: "हाँ, हम सर्जरी पर विचार करने से पहले लक्षित फिजियोथेरेपी जैसे गैर-इनवेसिव विकल्पों को प्राथमिकता देते हैं।" },
            ],

            emergencyTitle: "तीव्र ऑर्थो ट्रॉमा?",
            emergencySub: "फ्रैक्चर, जोड़ उतरना, या गंभीर दर्द? हमारी आपातकालीन ट्रॉमा टीम 24/7 तैयार है।",
            emergencyBtn: "इमरजेंसी ट्रॉमा लाइन",

            ctaTitle: "मजबूत हड्डियां, बेहतर जीवन",
            ctaSub: "आज ही हमारे शीर्ष विशेषज्ञों के साथ अपना ऑर्थोपेडिक मूल्यांकन निर्धारित करें।",
            ctaBtn: "ऑर्थो अपॉइंटमेंट बुक करें"
        }
    };

    const t = content[language];

    return (
        <div className="pt-20 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
            {/* 1. Hero Section */}
            <section className="relative py-24 bg-emerald-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-400 rounded-full -mr-40 -mt-40 blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-400 rounded-full -ml-40 -mb-40 blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest mb-8 border border-white/20">
                        <Dna size={14} className="animate-spin" />
                        <span>Premier Orthopedic Center</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1]">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-emerald-100 max-w-3xl mx-auto font-medium leading-relaxed">
                        {t.heroSub}
                    </p>
                </div>
            </section>

            {/* 2. Why Our Orthopedics? */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.whyTitle}</h2>
                    <div className="w-20 h-2 bg-emerald-600 mx-auto rounded-full"></div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {t.whyFeatures.map((feat, i) => {
                        const Icon = feat.icon;
                        return (
                            <div key={i} className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-white/5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl transition-all group">
                                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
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
                                        <h4 className="text-xl font-black mb-2 text-emerald-400">{proc.name}</h4>
                                        <p className="text-slate-400 font-medium">{proc.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-emerald-600 rounded-[3rem] blur-[120px] opacity-10 absolute inset-0"></div>
                            <img
                                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
                                alt="Ortho Surgery"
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
                            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600">
                                <Microscope size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-emerald-600">High-Precision Robotics</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{t.techTitle}</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{t.techDesc}</p>
                        <div className="space-y-4">
                            {t.techItems.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-lg font-bold text-slate-700 dark:text-slate-300">
                                    <CheckCircle2 className="text-emerald-500" size={20} />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                                <img src="https://images.unsplash.com/photo-1583911860205-021848815bb4?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Ortho Tech 1" />
                            </div>
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl mt-12">
                                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Ortho Tech 2" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Meet Our Ortho Specialists */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-16">{t.teamTitle}</h2>
                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {t.team.map((member, i) => (
                            <div key={i} className="group p-8 bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl border border-slate-100 dark:border-white/5 mx-4">
                                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-emerald-100 dark:border-emerald-900/30">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{member.name}</h4>
                                <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs mt-2">{member.role}</p>
                                <button className="mt-8 px-6 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold flex items-center gap-2 mx-auto hover:bg-emerald-600 dark:hover:bg-emerald-600 dark:hover:text-white transition-colors">
                                    Book Consultation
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
                            <Accessibility className="absolute top-10 right-10 text-emerald-100 dark:text-emerald-900/20 group-hover:scale-125 transition-transform" size={80} />
                            <p className="text-2xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-8 relative z-10 italic">"{story.text}"</p>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-600 font-black">
                                    {story.name.charAt(0)}
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white">{story.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. Orthopedic FAQ */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.faqTitle}</h2>
                        <div className="w-20 h-2 bg-emerald-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="space-y-4">
                        {t.faqs.map((faq, i) => (
                            <div key={i} className="rounded-3xl border border-slate-100 dark:border-white/5 overflow-hidden">
                                <button
                                    onClick={() => toggleFaq(i)}
                                    className="w-full flex items-center justify-between p-7 text-left bg-white dark:bg-slate-900"
                                >
                                    <span className="text-lg font-black text-slate-900 dark:text-white">{faq.q}</span>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeFaq === i ? 'bg-emerald-600 text-white rotate-180' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 rotate-0'}`}>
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

            {/* 8. Ortho & Trauma Emergency */}
            <section className="py-24 container mx-auto px-4">
                <div className="p-12 md:p-20 bg-emerald-950 rounded-[4rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-[100px]"></div>
                    <div className="relative z-10 space-y-8">
                        <div className="w-20 h-20 bg-emerald-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-2xl animate-pulse">
                            <PhoneCall size={40} />
                        </div>
                        <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter">{t.emergencyTitle}</h2>
                        <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">{t.emergencySub}</p>
                        <button className="px-12 py-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-xl uppercase tracking-widest shadow-2xl shadow-emerald-600/20 transition-all flex items-center justify-center gap-4 mx-auto">
                            <Accessibility size={28} />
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
                    <button className="px-12 py-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[2rem] font-black text-xl uppercase tracking-widest flex items-center justify-center gap-4 mx-auto shadow-2xl shadow-emerald-600/20 active:scale-95 transition-all">
                        <Calendar size={28} />
                        {t.ctaBtn}
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Orthopedic;
