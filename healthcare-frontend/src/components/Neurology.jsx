import React, { useState } from 'react';
import {
    Zap,
    Activity,
    ShieldCheck,
    Brain,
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
    Activity as Pulse,
    Waves
} from 'lucide-react';

const Neurology = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [activeFaq, setActiveFaq] = useState(null);

    const toggleFaq = (i) => setActiveFaq(activeFaq === i ? null : i);

    const content = {
        EN: {
            heroTitle: "Precision Care for Brain & Spine",
            heroSub: "Leading the way in neurological excellence with advanced diagnostics and compassionate neuro-surgical care.",

            // 1. Why Our Neurology?
            whyTitle: "Why Choose Our Neurology?",
            whyFeatures: [
                { title: "24/7 Stroke Unit", desc: "Rapid response for hyper-acute stroke management.", icon: Clock },
                { title: "Advanced Neuro-Surgery", desc: "Minimally invasive and microscopic surgical precision.", icon: Zap },
                { title: "Neuro-Rehab Center", desc: "Dedicated recovery plans for nerve and brain trauma.", icon: Activity },
                { title: "Comprehensive Testing", desc: "Advanced EEG, EMG, and nerve conduction studies.", icon: ShieldCheck },
            ],

            // 2. Procedures & Treatments
            procTitle: "Neurological Procedures & Treatments",
            procedures: [
                { name: "Epilepsy Management", desc: "Specialized care for seizure control and epilepsy surgery." },
                { name: "Complex Brain Surgery", desc: "Robotic-assisted and microscopic neurosurgical interventions." },
                { name: "Spine & Nerve Surgery", desc: "Advanced treatments for spinal disorders and nerve trauma." },
                { name: "Movement Disorders Care", desc: "Expert management for Parkinson's and other motor conditions." },
            ],

            // 3. Advanced Neuro Lab & Tech
            techTitle: "Next-Gen Neuro Diagnostics",
            techDesc: "Equipped with the world's most advanced neuro-imaging and diagnostic tools.",
            techItems: ["Functional MRI (fMRI)", "Intraoperative Neuro-monitoring", "High-Resolution EEG Lab"],

            // 4. Meet Our Neuro Specialists
            teamTitle: "Our Neurology Leaders",
            team: [
                { name: "Dr. James Carter", role: "Sr. Neurosurgeon", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
                { name: "Dr. Maya Gupta", role: "Sr. Neurologist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya" },
            ],

            // 5. Patient Success Stories
            storyTitle: "Neuro Recovery Stories",
            stories: [
                { name: "David Thompson", text: "The stroke unit's quick response was the only reason I am walking today." },
                { name: "Anjali Sharma", text: "My spine surgery was a success. Their post-op care is truly exceptional." },
            ],

            // 6. Neurology FAQ
            faqTitle: "Neurology FAQ",
            faqs: [
                { q: "What is a TIA (Mini-Stroke)?", a: "A Transient Ischemic Attack (TIA) is a temporary blockage of blood flow to the brain, serving as a warning for a future stroke." },
                { q: "What conditions do neurologists treat?", a: "Neurologists treat conditions like stroke, epilepsy, migraines, MS, and Parkinson's disease." },
            ],

            // 7. Neurological Emergency
            emergencyTitle: "Suspecting a Stroke?",
            emergencySub: "Remember FAST: Face, Arms, Speech, Time. Call our emergency nerve line now.",
            emergencyBtn: "Stroke Hotline",

            // 8. Consultation CTA
            ctaTitle: "Expert Care for Your Mind",
            ctaSub: "Book a consultation with our world-renowned neurologists.",
            ctaBtn: "Book Neuro Consultation"
        },
        HI: {
            heroTitle: "मस्तिष्क और रीढ़ की सटीक देखभाल",
            heroSub: "उन्नत निदान और करुणामय न्यूरो-सर्जिकल देखभाल के साथ न्यूरोलॉजिकल उत्कृष्टता में अग्रणी।",

            whyTitle: "हमारी न्यूरोलॉजी क्यों चुनें?",
            whyFeatures: [
                { title: "24/7 स्ट्रोक यूनिट", desc: "हाइपर-एक्यूट स्ट्रोक प्रबंधन के लिए त्वरित प्रतिक्रिया।", icon: Clock },
                { title: "उन्नत न्यूरो-सर्जरी", desc: "न्यूनतम इनवेसिव और सूक्ष्म सर्जिकल सटीकता।", icon: Zap },
                { title: "न्यूरो-रिहैब सेंटर", desc: "तंत्रिका और मस्तिष्क आघात के लिए समर्पित रिकवरी योजनाएं।", icon: Activity },
                { title: "व्यापक परीक्षण", desc: "उन्नत EEG, EMG, और तंत्रिका चालन अध्ययन।", icon: ShieldCheck },
            ],

            procTitle: "न्यूरोलॉजिकल प्रक्रियाएं और उपचार",
            procedures: [
                { name: "मिर्गी प्रबंधन", desc: "दौरे नियंत्रण और मिर्गी सर्जरी के लिए विशेष देखभाल।" },
                { name: "जटिल मस्तिष्क सर्जरी", desc: "रोबोटिक-सहायता प्राप्त और सूक्ष्म न्यूरोसर्जिकल हस्तक्षेप।" },
                { name: "रीढ़ और तंत्रिका सर्जरी", desc: "रीढ़ की हड्डी के विकारों और तंत्रिका आघात के लिए उन्नत उपचार।" },
                { name: "मूवमेंट डिसऑर्डर देखभाल", desc: "पार्किंसंस और अन्य मोटर स्थितियों के लिए विशेषज्ञ प्रबंधन।" },
            ],

            techTitle: "अगली पीढ़ी के न्यूरो निदान",
            techDesc: "दुनिया के सबसे उन्नत न्यूरो-इमेजिंग और नैदानिक उपकरणों से लैस।",
            techItems: ["फंक्शनल MRI (fMRI)", "इंट्राऑपरेटिव न्यूरो-मॉनिटरिंग", "हाई-रिज़ॉल्यूशन EEG लैब"],

            teamTitle: "हमारे न्यूरोलॉजी लीडर्स",
            team: [
                { name: "डॉ. जेम्स कार्टर", role: "वरिष्ठ न्यूरोसर्जन", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
                { name: "डॉ. माया गुप्ता", role: "वरिष्ठ न्यूरोलॉजिस्ट", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya" },
            ],

            storyTitle: "न्यूरो रिकवरी कहानियां",
            stories: [
                { name: "डेविड थॉम्पसन", text: "स्ट्रोक यूनिट की त्वरित प्रतिक्रिया ही एकमात्र कारण थी कि मैं आज चल रहा हूँ।" },
                { name: "अंजलि शर्मा", text: "मेरी रीढ़ की सर्जरी सफल रही। उनकी पोस्ट-ऑप देखभाल वास्तव में असाधारण है।" },
            ],

            faqTitle: "न्यूरोलॉजी FAQ",
            faqs: [
                { q: "TIA (मिनी-स्ट्रोक) क्या है?", a: "एक ट्रांजिएंट इस्केमिक अटैक (TIA) मस्तिष्क में रक्त के प्रवाह का एक अस्थायी अवरोध है, जो भविष्य के स्ट्रोक के लिए चेतावनी के रूप में कार्य करता है।" },
                { q: "न्यूरोलॉजिस्ट किन स्थितियों का इलाज करते हैं?", a: "न्यूरोलॉजिस्ट स्ट्रोक, मिर्गी, माइग्रेन, MS और पार्किंसंस रोग जैसी स्थितियों का इलाज करते हैं।" },
            ],

            emergencyTitle: "स्ट्रोक का संदेह?",
            emergencySub: "FAST याद रखें: चेहरा, हाथ, भाषण, समय। अभी हमारी आपातकालीन तंत्रिका लाइन पर कॉल करें।",
            emergencyBtn: "स्ट्रोक हॉटलाइन",

            ctaTitle: "आपके मस्तिष्क के लिए विशेषज्ञ देखभाल",
            ctaSub: "हमारे विश्व प्रसिद्ध न्यूरोलॉजिस्ट के साथ परामर्श बुक करें।",
            ctaBtn: "न्यूरो परामर्श बुक करें"
        }
    };

    const t = content[language];

    return (
        <div className="pt-20 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
            {/* 1. Hero Section */}
            <section className="relative py-24 bg-indigo-900 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full -mr-40 -mt-40 blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-400 rounded-full -ml-40 -mb-40 blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest mb-8 border border-white/20">
                        <Brain size={14} className="animate-pulse fill-white" />
                        <span>Excellence in Neurology</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1]">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto font-medium leading-relaxed">
                        {t.heroSub}
                    </p>
                </div>
            </section>

            {/* 2. Why Our Neurology? */}
            <section className="py-24 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.whyTitle}</h2>
                    <div className="w-20 h-2 bg-indigo-600 mx-auto rounded-full"></div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {t.whyFeatures.map((feat, i) => {
                        const Icon = feat.icon;
                        return (
                            <div key={i} className="p-8 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-white/5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl transition-all group">
                                <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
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
                                        <h4 className="text-xl font-black mb-2 text-indigo-400">{proc.name}</h4>
                                        <p className="text-slate-400 font-medium">{proc.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-indigo-600 rounded-[3rem] blur-[120px] opacity-10 absolute inset-0"></div>
                            <img
                                src="https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800"
                                alt="Neuro Lab"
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
                            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600">
                                <Microscope size={24} />
                            </div>
                            <span className="text-xs font-black uppercase tracking-widest text-indigo-600">Advanced Neuro Station</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{t.techTitle}</h2>
                        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{t.techDesc}</p>
                        <div className="space-y-4">
                            {t.techItems.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-lg font-bold text-slate-700 dark:text-slate-300">
                                    <CheckCircle2 className="text-indigo-500" size={20} />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                        <div className="space-y-4 pt-12">
                            <div className="aspect-[3/4] rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Neuro 1" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="aspect-[3/4] rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1576086213369-97a306dca664?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Neuro 2" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Our Managers / Specialists */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-16">{t.teamTitle}</h2>
                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {t.team.map((member, i) => (
                            <div key={i} className="group p-8 bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl border border-slate-100 dark:border-white/5">
                                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-6 border-4 border-indigo-100 dark:border-indigo-900/30">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h4 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{member.name}</h4>
                                <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs mt-2">{member.role}</p>
                                <button className="mt-8 px-6 py-3 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold flex items-center gap-2 mx-auto hover:bg-indigo-600 dark:hover:bg-indigo-600 dark:hover:text-white transition-colors">
                                    Book Consultation
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Success Stories */}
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
                            <Brain className="absolute top-10 right-10 text-indigo-100 dark:text-indigo-900/20 group-hover:scale-125 transition-transform" size={80} />
                            <p className="text-2xl font-medium text-slate-800 dark:text-slate-200 leading-relaxed mb-8 relative z-10 italic">"{story.text}"</p>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-indigo-600 font-black">
                                    {story.name.charAt(0)}
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white">{story.name}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7. Neurology FAQ */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4">{t.faqTitle}</h2>
                        <div className="w-20 h-2 bg-indigo-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="space-y-4">
                        {t.faqs.map((faq, i) => (
                            <div key={i} className="rounded-3xl border border-slate-100 dark:border-white/5 overflow-hidden">
                                <button
                                    onClick={() => toggleFaq(i)}
                                    className="w-full flex items-center justify-between p-7 text-left bg-white dark:bg-slate-900"
                                >
                                    <span className="text-lg font-black text-slate-900 dark:text-white">{faq.q}</span>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeFaq === i ? 'bg-indigo-600 text-white rotate-180' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 rotate-0'}`}>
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

            {/* 8. Neurological Emergency */}
            <section className="py-24 container mx-auto px-4">
                <div className="p-12 md:p-20 bg-indigo-950 rounded-[4rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]"></div>
                    <div className="relative z-10 space-y-8">
                        <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mx-auto shadow-2xl animate-pulse">
                            <PhoneCall size={40} />
                        </div>
                        <h2 className="text-3xl md:text-6xl font-black text-white uppercase tracking-tighter">{t.emergencyTitle}</h2>
                        <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">{t.emergencySub}</p>
                        <button className="px-12 py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-xl uppercase tracking-widest shadow-2xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-4 mx-auto">
                            <Brain size={28} />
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
                    <button className="px-12 py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black text-xl uppercase tracking-widest flex items-center justify-center gap-4 mx-auto shadow-2xl shadow-indigo-600/20 active:scale-95 transition-all">
                        <Calendar size={28} />
                        {t.ctaBtn}
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Neurology;
