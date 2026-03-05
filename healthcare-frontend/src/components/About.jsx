import React, { useState } from 'react';
import {
    Heart,
    Award,
    ShieldCheck,
    Activity,
    Target,
    Eye,
    Users,
    Users2,
    CalendarCheck2,
    Clock3,
    CheckCircle2,
    ArrowRight,
    Milestone,
    Star,
    MessageCircle,
    HelpCircle,
    PhoneCall,
    Mail,
    MapPin,
    Send,
    ChevronDown,
    ChevronUp,
    Plus,
    Stethoscope,
    BriefcaseMedical,
    Lightbulb,
} from 'lucide-react';

const About = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [activeFaq, setActiveFaq] = useState(null);

    const content = {
        EN: {
            heroTitle: "Compassionate Care, Advanced Technology",
            heroSubtitle: "We are committed to excellence in healthcare, combining human touch with digital innovation for a healthier tomorrow.",

            // 1. Who We Are
            whoTitle: "Who We Are",
            whoDesc: "HealthCare Hospital is a leading multi-specialty institution dedicated to providing accessible, high-quality medical services. Founded on the principles of integrity and empathy, we have grown into a trusted medical hub for thousands of families.",

            // 2. Our Vision & Mission
            visionTitle: "Our Vision",
            visionDesc: "To be the most trusted healthcare provider globally, recognized for medical excellence and patient-centric innovation.",
            missionTitle: "Our Mission",
            missionDesc: "To deliver compassionate, comprehensive, and evidence-based healthcare with a focus on patient safety and exceptional outcomes.",

            // 3. What We Offer
            offerTitle: "What We Offer",
            offers: [
                { title: "24/7 Emergency", desc: "Rapid response medical team available every second of the day.", icon: Clock3 },
                { title: "Digital Booking", desc: "Easy online appointment scheduling through our secure platform.", icon: CalendarCheck2 },
                { title: "Expert Diagnostics", desc: "Advanced labs and imaging for accurate and fast results.", icon: Activity },
                { title: "Holistic Rehab", desc: "Post-treatment care including physiotherapy and counseling.", icon: BriefcaseMedical },
            ],

            // 4. Meet Our Team
            teamTitle: "Meet Our Team",
            team: [
                { name: "Dr. Arya Stark", role: "Chief Surgeon", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arya" },
                { name: "Mr. John Doe", role: "Founder & CEO", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John" },
                { name: "Dr. Sarah Miller", role: "Head of Cardiology", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
                { name: "Dr. Kevin Lee", role: "Neuro specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin" },
            ],

            // 5. How It Works
            howTitle: "How It Works",
            steps: [
                { title: "Find a Doctor", desc: "Browse through our list of expert specialists." },
                { title: "Book Online", desc: "Choose your preferred date and time slot." },
                { title: "Consultation", desc: "Meet your doctor in person or via telemedicine." },
                { title: "Follow-up", desc: "Get digital prescriptions and clear recovery plans." },
            ],

            // 6. Why Choose Us?
            whyTitle: "Why Choose Us?",
            whyFeatures: [
                { title: "100% Patient Privacy", icon: ShieldCheck },
                { title: "Modern Facilities", icon: Lightbulb },
                { title: "Award Winning Team", icon: Award },
                { title: "Affordable Care", icon: Heart },
            ],

            // 7. Our Journey
            journeyTitle: "Our Journey",
            milestones: [
                { year: "1998", event: "Foundation of HealthCare Hospital" },
                { year: "2010", event: "Reached 500 Bed Capacity" },
                { year: "2020", event: "Launched Telemedicine Platform" },
                { year: "2024", event: "Voted Best Regional Hospital" },
            ],

            // 8. Testimonials
            testimonialTitle: "Voices of Trust",
            testimonials: [
                { name: "Vikram Bose", role: "Patient", text: "The nursing staff and doctors are incredibly professional. Highly recommended!" },
                { name: "Dr. Lisa Ray", role: "Cardiac Specialist", text: "Proud to be part of an organization that puts patient safety above everything else." },
            ],

            // 9. FAQs
            faqTitle: "Frequently Asked Questions",
            faqs: [
                { q: "Do you offer emergency ambulance services?", a: "Yes, we provide 24/7 advanced life support ambulance services." },
                { q: "Can I book a same-day appointment?", a: "Yes, based on specialist availability, you can book same-day slots via our app." },
                { q: "Is insurance accepted here?", a: "We are paneled with major national and international insurance providers." },
            ],

            // 10. Get in Touch
            contactTitle: "Get in Touch",
            contactDetails: [
                { icon: PhoneCall, text: "+91 98765 43210" },
                { icon: Mail, text: "care@healthcare.com" },
                { icon: MapPin, text: "HealthCare City, NY 10001" },
            ],
            formPlaceholder: { name: "Name", email: "Email", msg: "Message", btn: "Send Message" }
        },
        HI: {
            heroTitle: "दयालु देखभाल, उन्नत तकनीक",
            heroSubtitle: "हम स्वास्थ्य सेवा में उत्कृष्टता के लिए प्रतिबद्ध हैं, एक स्वस्थ कल के लिए मानवीय स्पर्श को डिजिटल नवाचार के साथ मिलाते हैं।",

            whoTitle: "हम कौन हैं",
            whoDesc: "हेल्थकेयर अस्पताल एक अग्रणी मल्टी-स्पेशलिटी संस्थान है जो सुलभ, उच्च गुणवत्ता वाली चिकित्सा सेवाएं प्रदान करने के लिए समर्पित है। अखंडता और सहानुभूति के सिद्धांतों पर आधारित, हम हजारों परिवारों के लिए एक विश्वसनीय चिकित्सा केंद्र बन गए हैं।",

            visionTitle: "हमारा दृष्टिकोण",
            visionDesc: "चिकित्सा उत्कृष्टता और रोगी-केंद्रित नवाचार के लिए पहचाने जाने वाले विश्व स्तर पर सबसे भरोसेमंद स्वास्थ्य सेवा प्रदाता बनना।",
            missionTitle: "हमारा लक्ष्य",
            missionDesc: "रोगी सुरक्षा और असाधारण परिणामों पर ध्यान देने के साथ दयालु, व्यापक और साक्ष्य-आधारित स्वास्थ्य सेवा प्रदान करना।",

            offerTitle: "हम क्या प्रदान करते हैं",
            offers: [
                { title: "24/7 आपातकालीन", desc: "दिन के हर सेकंड उपलब्ध त्वरित प्रतिक्रिया चिकित्सा टीम।", icon: Clock3 },
                { title: "डिजिटल बुकिंग", desc: "हमारे सुरक्षित प्लेटफॉर्म के माध्यम से आसान ऑनलाइन अपॉइंटमेंट शेड्यूलिंग।", icon: CalendarCheck2 },
                { title: "विशेषज्ञ निदान", desc: "सटीक और तेज़ परिणामों के लिए उन्नत लैब और इमेजिंग।", icon: Activity },
                { title: "समग्र पुनर्वसन", desc: "फिजियोथेरेपी और परामर्श सहित उपचार के बाद की देखभाल।", icon: BriefcaseMedical },
            ],

            teamTitle: "हमारी टीम",
            team: [
                { name: "डॉ. आर्या स्टार्क", role: "मुख्य सर्जन", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arya" },
                { name: "मि. जॉन डो", role: "संस्थापक और सीईओ", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=John" },
                { name: "डॉ. सारा मिलर", role: "कार्डियोलॉजी विभाग की प्रमुख", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
                { name: "डॉ. केविन ली", role: "न्यूरो विशेषज्ञ", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin" },
            ],

            howTitle: "यह कैसे काम करता है",
            steps: [
                { title: "डॉक्टर खोजें", desc: "विशेषज्ञ विशेषज्ञों की हमारी सूची ब्राउज़ करें।" },
                { title: "ऑनलाइन बुक करें", desc: "अपनी पसंदीदा तिथि और समय स्लॉट चुनें।" },
                { title: "परामर्श", desc: "व्यक्तिगत रूप से या टेलीमेडिसिन के माध्यम से अपने डॉक्टर से मिलें।" },
                { title: "फॉलो-अप", desc: "डिजिटल नुस्खे और स्पष्ट रिकवरी योजनाएं प्राप्त करें।" },
            ],

            whyTitle: "हमें क्यों चुनें?",
            whyFeatures: [
                { title: "100% रोगी गोपनीयता", icon: ShieldCheck },
                { title: "आधुनिक सुविधाएं", icon: Lightbulb },
                { title: "पुरस्कार विजेता टीम", icon: Award },
                { title: "किफ़ायती देखभाल", icon: Heart },
            ],

            journeyTitle: "हमारी यात्रा",
            milestones: [
                { year: "1998", event: "हेल्थकेयर अस्पताल की स्थापना" },
                { year: "2010", event: "500 बेड क्षमता तक पहुँचे" },
                { year: "2020", event: "टेलीमेडिसिन प्लेटफॉर्म लॉन्च किया" },
                { year: "2024", event: "सर्वश्रेष्ठ क्षेत्रीय अस्पताल चुना गया" },
            ],

            testimonialTitle: "भरोसे की आवाज़ें",
            testimonials: [
                { name: "विक्रम बोस", role: "मरीज", text: "नर्सिंग स्टाफ और डॉक्टर अविश्वसनीय रूप से पेशेवर हैं। अत्यधिक अनुशंसित!" },
                { name: "डॉ. लीसा रे", role: "हृदय विशेषज्ञ", text: "ऐसे संगठन का हिस्सा होने पर गर्व है जो सब कुछ से ऊपर रोगी सुरक्षा रखता है।" },
            ],

            faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
            faqs: [
                { q: "क्या आप आपातकालीन एम्बुलेंस सेवाएं प्रदान करते हैं?", a: "हाँ, हम 24/7 उन्नत जीवन रक्षक एम्बुलेंस सेवाएं प्रदान करते हैं।" },
                { q: "क्या मैं उसी दिन का अपॉइंटमेंट बुक कर सकता हूँ?", a: "हाँ, विशेषज्ञ की उपलब्धता के आधार पर, आप हमारे ऐप के माध्यम से उसी दिन के स्लॉट बुक कर सकते हैं।" },
                { q: "क्या यहाँ बीमा स्वीकार किया जाता है?", a: "हम प्रमुख राष्ट्रीय और अंतर्राष्ट्रीय बीमा प्रदाताओं के साथ पैनलबद्ध हैं।" },
            ],

            contactTitle: "संपर्क करें",
            contactDetails: [
                { icon: PhoneCall, text: "+91 98765 43210" },
                { icon: Mail, text: "care@healthcare.com" },
                { icon: MapPin, text: "हेल्थकेयर सिटी, न्यूयॉर्क 10001" },
            ],
            formPlaceholder: { name: "नाम", email: "ईमेल", msg: "संदेश", btn: "संदेश भेजें" }
        }
    };

    const t = content[language];

    const toggleFaq = (i) => setActiveFaq(activeFaq === i ? null : i);

    return (
        <div className="pt-20 bg-white dark:bg-slate-950 transition-colors duration-500 overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative py-24 bg-blue-600 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full -mr-40 -mt-40 blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400 rounded-full -ml-40 -mb-40 blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest mb-8 border border-white/20">
                        <Award size={14} className="animate-bounce" />
                        <span>Celebrating 25 Years of Excellence</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1]">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-medium leading-relaxed">
                        {t.heroSubtitle}
                    </p>
                </div>
            </section>

            {/* 1. Who We Are */}
            <section className="py-24 container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative">
                        <div className="aspect-square bg-blue-600 rounded-[3rem] rotate-3 scale-95 opacity-10 absolute inset-0"></div>
                        <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-[3rem] shadow-2xl overflow-hidden group">
                            <img
                                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                                alt="Hospital Building"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute -bottom-8 -right-8 p-8 bg-blue-600 rounded-3xl text-white shadow-2xl hidden md:block">
                            <p className="text-4xl font-black mb-1">500+</p>
                            <p className="text-xs font-bold uppercase tracking-widest opacity-80">Modern Beds</p>
                        </div>
                    </div>
                    <div className="space-y-8">
                        <div className="w-16 h-2 bg-blue-600 rounded-full"></div>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
                            {t.whoTitle}
                        </h2>
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                            {t.whoDesc}
                        </p>
                        <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black transition-all shadow-xl shadow-blue-500/25 flex items-center gap-2 group">
                            Explore History
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>

            {/* 2. Our Vision & Mission */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-12 bg-white dark:bg-slate-800 rounded-[3rem] shadow-xl border border-slate-100 dark:border-white/5 hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/40 rounded-2xl flex items-center justify-center text-blue-600 mb-8">
                                <Eye size={32} />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-6 uppercase tracking-tight">{t.visionTitle}</h3>
                            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                {t.visionDesc}
                            </p>
                        </div>
                        <div className="p-12 bg-blue-600 rounded-[3rem] shadow-xl text-white hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white mb-8">
                                <Target size={32} />
                            </div>
                            <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">{t.missionTitle}</h3>
                            <p className="text-lg text-blue-50 font-medium leading-relaxed opacity-90">
                                {t.missionDesc}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. What We Offer */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
                            {t.offerTitle}
                        </h2>
                        <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {t.offers.map((offer, i) => {
                            const Icon = offer.icon;
                            return (
                                <div key={i} className="p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-white/10 shadow-sm hover:shadow-2xl transition-all group">
                                    <div className="w-14 h-14 bg-slate-50 dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <Icon size={28} />
                                    </div>
                                    <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3">{offer.title}</h4>
                                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 leading-relaxed uppercase tracking-widest mb-4">Service Layer</p>
                                    <p className="text-slate-600 dark:text-slate-400 font-medium">{offer.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 4. Meet Our Team */}
            <section className="py-24 bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                                {t.teamTitle}
                            </h2>
                            <p className="text-slate-400 text-lg font-medium opacity-80">
                                Guided by visionary leadership and the most talented medical minds in the industry.
                            </p>
                        </div>
                        <button className="px-6 py-3 border-2 border-slate-700 hover:border-blue-500 text-white rounded-xl font-bold transition-all">
                            Join Our Team
                        </button>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {t.team.map((member, i) => (
                            <div key={i} className="group relative">
                                <div className="aspect-square rounded-3xl overflow-hidden bg-slate-800 border border-white/5 relative mb-4">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                        <div className="flex gap-3">
                                            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-blue-600 transition-colors cursor-pointer">
                                                <Star size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <h4 className="text-xl font-black text-white">{member.name}</h4>
                                <p className="text-sm font-bold text-blue-400 uppercase tracking-widest mt-1">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. How It Works */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
                            {t.howTitle}
                        </h2>
                        <div className="w-24 h-2 bg-indigo-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 dark:bg-slate-800 hidden lg:block -translate-y-1/2 -z-10"></div>

                        {t.steps.map((step, i) => (
                            <div key={i} className="text-center relative group">
                                <div className="w-16 h-16 bg-white dark:bg-slate-800 border-4 border-slate-50 dark:border-slate-900 rounded-full flex items-center justify-center text-2xl font-black text-blue-600 mx-auto mb-8 shadow-xl group-hover:scale-110 transition-transform">
                                    {i + 1}
                                </div>
                                <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3">{step.title}</h4>
                                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Why Choose Us? */}
            <section className="py-24 bg-blue-50 dark:bg-blue-900/10">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-6xl font-black text-slate-900 dark:text-white">
                                {t.whyTitle}
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
                                We combine the highest clinical standards with an unwavering focus on your comfort and peace of mind.
                            </p>
                            <div className="grid grid-cols-2 gap-4 pt-6">
                                {t.whyFeatures.map((feat, i) => {
                                    const Icon = feat.icon;
                                    return (
                                        <div key={i} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-white/5">
                                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-600/20 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                                                <Icon size={20} />
                                            </div>
                                            <span className="font-black text-sm text-slate-900 dark:text-white leading-tight">{feat.title}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-600 blur-[120px] opacity-10"></div>
                            <div className="relative z-10 glass p-8 rounded-[3rem] border border-white dark:border-white/10 shadow-2xl">
                                <div className="flex items-center gap-6 mb-8 p-6 bg-slate-900 rounded-3xl text-white">
                                    <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl font-black animate-pulse">98%</div>
                                    <div>
                                        <p className="text-xl font-black italic">Success Rate</p>
                                        <p className="text-blue-400 font-bold uppercase tracking-widest text-[10px]">Verified clinical outcomes</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-end px-2">
                                        <span className="text-sm font-black text-slate-900 dark:text-white">Patient Satisfaction</span>
                                        <span className="text-xs font-black text-blue-600">4.9/5.0</span>
                                    </div>
                                    <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1 shadow-inner">
                                        <div className="h-full bg-blue-600 rounded-full animate-grow-width" style={{ width: '95%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Our Journey */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
                            {t.journeyTitle}
                        </h2>
                        <div className="w-24 h-2 bg-emerald-500 mx-auto rounded-full"></div>
                    </div>
                    <div className="space-y-12 max-w-4xl mx-auto">
                        {t.milestones.map((milestone, i) => (
                            <div key={i} className="flex gap-8 group">
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-slate-100 dark:border-white/10 flex items-center justify-center text-xl font-black text-slate-900 dark:text-white group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
                                        {milestone.year}
                                    </div>
                                    {i !== t.milestones.length - 1 && <div className="w-0.5 flex-1 bg-slate-100 dark:bg-white/10 my-4"></div>}
                                </div>
                                <div className="pt-4">
                                    <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-2">{milestone.event}</h4>
                                    <p className="text-slate-500 dark:text-slate-400 font-medium">An impactful phase that redefined our institutional growth and standards.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. Testimonials */}
            <section className="py-24 bg-slate-900 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-600/30 to-transparent"></div>
                <div className="container mx-auto px-4">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                            {t.testimonialTitle}
                        </h2>
                        <div className="flex justify-center gap-1 mb-6">
                            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} className="text-amber-400 fill-amber-400" />)}
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-12">
                        {t.testimonials.map((test, i) => (
                            <div key={i} className="p-12 glass rounded-[3rem] border border-white/10 shadow-2xl relative group">
                                <div className="absolute -top-6 -left-6 w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 transition-transform">
                                    <MessageCircle size={32} />
                                </div>
                                <p className="text-2xl italic text-white/90 font-medium leading-[1.6] mb-10">"{test.text}"</p>
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-full bg-slate-800 overflow-hidden border-2 border-blue-500/30 shadow-inner">
                                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${test.name}`} alt={test.name} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-black text-white">{test.name}</h4>
                                        <p className="text-xs font-black text-blue-400 uppercase tracking-widest leading-none mt-1">{test.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9. FAQs */}
            <section className="py-24 container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
                            {t.faqTitle}
                        </h2>
                        <div className="w-24 h-2 bg-pink-500 mx-auto rounded-full"></div>
                    </div>
                    <div className="space-y-4">
                        {t.faqs.map((faq, i) => (
                            <div key={i} className="rounded-3xl border border-slate-100 dark:border-white/10 overflow-hidden hover:border-blue-200 dark:hover:border-blue-900 transition-colors">
                                <button
                                    onClick={() => toggleFaq(i)}
                                    className="w-full flex items-center justify-between p-7 text-left bg-white dark:bg-slate-900 transition-colors"
                                >
                                    <span className="text-[17px] font-black text-slate-900 dark:text-white leading-snug">{faq.q}</span>
                                    <div className={`w-8 h-8 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center transition-all ${activeFaq === i ? 'bg-blue-600 border-blue-600 text-white rotate-180' : 'text-slate-400 rotate-0'}`}>
                                        <ChevronDown size={20} />
                                    </div>
                                </button>
                                {activeFaq === i && (
                                    <div className="px-7 pb-7 pt-2 text-slate-600 dark:text-slate-400 font-medium leading-relaxed animate-fade-in-down">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 10. Get in Touch */}
            <section className="py-24 bg-slate-50 dark:bg-slate-900/40">
                <div className="container mx-auto px-4">
                    <div className="bg-white dark:bg-slate-800 rounded-[4rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-white/5 relative">
                        <div className="grid lg:grid-cols-2 gap-0">
                            <div className="p-12 md:p-16 lg:p-20 bg-blue-600 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[100px]"></div>
                                <h2 className="text-3xl md:text-5xl font-black mb-10 leading-tight">
                                    {t.contactTitle}
                                </h2>
                                <div className="space-y-10">
                                    {t.contactDetails.map((detail, i) => {
                                        const Icon = detail.icon;
                                        return (
                                            <div key={i} className="flex items-center gap-6 group">
                                                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-all shadow-lg scale-110">
                                                    <Icon size={24} />
                                                </div>
                                                <span className="text-lg md:text-xl font-black opacity-90">{detail.text}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="mt-16 pt-10 border-t border-white/10">
                                    <p className="text-sm font-bold opacity-60 uppercase tracking-widest mb-6">Trusted Accreditation</p>
                                    <div className="flex gap-6 opacity-40">
                                        <div className="w-10 h-10 border-2 border-white rounded-lg"></div>
                                        <div className="w-10 h-10 border-2 border-white rounded-lg"></div>
                                        <div className="w-10 h-10 border-2 border-white rounded-lg"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-12 md:p-16 lg:p-20">
                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 ml-1">{t.formPlaceholder.name}</label>
                                            <input type="text" className="w-full h-16 px-6 bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 transition-colors font-bold" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 ml-1">{t.formPlaceholder.email}</label>
                                            <input type="email" className="w-full h-16 px-6 bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-2xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 transition-colors font-bold" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 ml-1">{t.formPlaceholder.msg}</label>
                                        <textarea rows="5" className="w-full p-6 bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 transition-colors font-bold resize-none"></textarea>
                                    </div>
                                    <button className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 active:scale-95">
                                        <Send size={20} />
                                        {t.formPlaceholder.btn}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
