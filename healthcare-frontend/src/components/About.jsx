import React from 'react';
import {
    History,
    Target,
    Eye,
    Users,
    Award,
    Activity,
    Heart,
    Medal,
    ShieldCheck,
    Stethoscope
} from 'lucide-react';

const About = ({ language }) => {
    const isEnglish = language === 'EN';

    const content = {
        EN: {
            heroTitle: "Redefining Healthcare Excellence",
            heroSubtitle: "Dedicated to providing world-class medical services with a touch of compassion and cutting-edge technology.",
            mission: "Our Mission",
            missionDesc: "To provide accessible, high-quality healthcare with compassion and excellence, ensuring the best possible outcomes for our patients.",
            vision: "Our Vision",
            visionDesc: "To be the leading healthcare provider in the region, recognized for clinical excellence, patient-centered care, and innovation.",
            values: "Our Core Values",
            stats: [
                { label: "Years of Excellence", value: "25+" },
                { label: "Expert Doctors", value: "150+" },
                { label: "Modern Beds", value: "500+" },
                { label: "Happy Patients", value: "1M+" }
            ],
            valueList: [
                { title: "Compassion", desc: "Treating every patient with kindness and empathy.", icon: <Heart className="text-pink-500" /> },
                { title: "Excellence", desc: "Striving for the highest standards in everything we do.", icon: <Award className="text-amber-500" /> },
                { title: "Integrity", desc: "Maintaining transparency and honesty in our care.", icon: <ShieldCheck className="text-emerald-500" /> },
                { title: "Innovation", desc: "Embracing new technologies to improve patient care.", icon: <Activity className="text-blue-500" /> }
            ]
        },
        HI: {
            heroTitle: "स्वास्थ्य सेवा उत्कृष्टता को पुनर्परिभाषित करना",
            heroSubtitle: "करुणा और अत्याधुनिक तकनीक के साथ विश्व स्तरीय चिकित्सा सेवाएं प्रदान करने के लिए समर्पित।",
            mission: "हमारा लक्ष्य",
            missionDesc: "सहानुभूति और उत्कृष्टता के साथ सुलभ, उच्च गुणवत्ता वाली स्वास्थ्य सेवा प्रदान करना, हमारे रोगियों के लिए सर्वोत्तम संभव परिणाम सुनिश्चित करना।",
            vision: "हमारा दृष्टिकोण",
            visionDesc: "क्षेत्र में अग्रणी स्वास्थ्य सेवा प्रदाता बनना, जो नैदानिक उत्कृष्टता, रोगी-केंद्रित देखभाल और नवाचार के लिए पहचाना जाए।",
            values: "हमारे मूल मूल्य",
            stats: [
                { label: "उत्कृष्टता के वर्ष", value: "25+" },
                { label: "विशेषज्ञ डॉक्टर", value: "150+" },
                { label: "आधुनिक बेड", value: "500+" },
                { label: "खुश मरीज", value: "1M+" }
            ],
            valueList: [
                { title: "सहानुभूति", desc: "प्रत्येक रोगी के साथ दया और सहानुभूति के साथ व्यवहार करना।", icon: <Heart className="text-pink-500" /> },
                { title: "उत्कृष्टता", desc: "हम जो कुछ भी करते हैं उसमें उच्चतम मानकों के लिए प्रयास करना।", icon: <Award className="text-amber-500" /> },
                { title: "अखंडता", desc: "हमारी देखभाल में पारदर्शिता और ईमानदारी बनाए रखना।", icon: <ShieldCheck className="text-emerald-500" /> },
                { title: "नवाचार", desc: "रोगी देखभाल में सुधार के लिए नई तकनीकों को अपनाना।", icon: <Activity className="text-blue-500" /> }
            ]
        }
    };

    const t = content[language];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-blue-600 to-indigo-800 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-20 -mt-20 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full -ml-20 -mb-20 blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-medium">
                        {t.heroSubtitle}
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <div className="container mx-auto px-4 -mt-16 relative z-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                    {t.stats.map((stat, i) => (
                        <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl shadow-blue-500/5 border border-slate-100 dark:border-slate-700 text-center transform hover:-translate-y-2 transition-all duration-300">
                            <div className="text-3xl md:text-4xl font-black text-blue-600 dark:text-blue-400 mb-2">{stat.value}</div>
                            <div className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mission & Vision */}
            <section className="py-24 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="relative p-8 bg-blue-50 dark:bg-blue-900/20 rounded-3xl border border-blue-100 dark:border-blue-800">
                                <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                                    <Target size={24} />
                                </div>
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{t.mission}</h2>
                                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                    {t.missionDesc}
                                </p>
                            </div>
                            <div className="relative p-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-3xl border border-indigo-100 dark:border-indigo-800">
                                <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">
                                    <Eye size={24} />
                                </div>
                                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{t.vision}</h2>
                                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                    {t.visionDesc}
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-blue-600 rounded-[3rem] overflow-hidden rotate-3 scale-95 opacity-20 absolute inset-0"></div>
                            <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-[3rem] overflow-hidden relative shadow-2xl flex items-center justify-center">
                                <Stethoscope size={200} className="text-blue-500/20" />
                                <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                                    <div className="space-y-4">
                                        <Medal size={48} className="mx-auto text-blue-600" />
                                        <h3 className="text-3xl font-black text-slate-900 dark:text-white">Trusted by Thousands</h3>
                                        <p className="text-slate-600 dark:text-slate-400 font-medium whitespace-pre-line">
                                            {isEnglish ? "Awarded as the 'Best Multispecialty Hospital' in the Region" : "क्षेत्र में 'सर्वश्रेष्ठ मल्टीस्पेशलिटी अस्पताल' के रूप में सम्मानित"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-slate-50 dark:bg-slate-800/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">{t.values}</h2>
                        <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {t.valueList.map((value, i) => (
                            <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 hover:-translate-y-2 transition-all">
                                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                                    {React.cloneElement(value.icon, { size: 28 })}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{value.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 font-medium">
                                    {value.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
