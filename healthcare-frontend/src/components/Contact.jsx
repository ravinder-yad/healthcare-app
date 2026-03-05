import React, { useState } from 'react';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    MessageSquare,
    Headphones,
    ShieldCheck,
    ArrowRight,
    Globe,
    Navigation as NavigationIcon
} from 'lucide-react';

const Contact = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        subject: '',
        message: ''
    });

    const t = {
        EN: {
            heroTitle: "Get in Touch",
            heroSub: "Have questions? We're here to help. Reach out to our 24/7 medical support team.",
            supportTitle: "Contact Information",
            supportSub: "Reach us through any of these channels for immediate assistance.",
            formTitle: "Send a Message",
            formSub: "Fill out the form below and our team will get back to you within 24 hours.",
            labelName: "Full Name",
            labelEmail: "Email Address",
            labelSubject: "Subject",
            labelMessage: "Your Message",
            placeholderName: "Enter your full name",
            placeholderEmail: "Enter your email address",
            placeholderSubject: "What is this regarding?",
            placeholderMessage: "Tell us how we can help you...",
            submitBtn: "Send Message",
            emergencyTitle: "Emergency 24/7",
            receptionTitle: "Main Reception",
            emailSupport: "Support Email",
            emailCareers: "Careers",
            addressTitle: "Our Location",
            hoursTitle: "Opening Hours",
            successMsg: "Message sent successfully!"
        },
        HI: {
            heroTitle: "संपर्क करें",
            heroSub: "प्रश्न हैं? हम यहाँ मदद के लिए हैं। हमारी 24/7 चिकित्सा सहायता टीम से संपर्क करें।",
            supportTitle: "संपर्क जानकारी",
            supportSub: "तत्काल सहायता के लिए इनमें से किसी भी माध्यम से हमसे संपर्क करें।",
            formTitle: "एक संदेश भेजें",
            formSub: "नीचे दिया गया फॉर्म भरें और हमारी टीम 24 घंटों के भीतर आपसे संपर्क करेगी।",
            labelName: "पूरा नाम",
            labelEmail: "ईमेल पता",
            labelSubject: "विषय",
            labelMessage: "आपका संदेश",
            placeholderName: "अपना पूरा नाम दर्ज करें",
            placeholderEmail: "अपना ईमेल पता दर्ज करें",
            placeholderSubject: "यह किस बारे में है?",
            placeholderMessage: "हमें बताएं कि हम आपकी कैसे मदद कर सकते हैं...",
            submitBtn: "संदेश भेजें",
            emergencyTitle: "आपातकालीन 24/7",
            receptionTitle: "मुख्य रिसेप्शन",
            emailSupport: "सहायता ईमेल",
            emailCareers: "करियर",
            addressTitle: "हमारा स्थान",
            hoursTitle: "खुलने का समय",
            successMsg: "संदेश सफलतापूर्वक भेजा गया!"
        }
    }[language];

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted:', formData);
        alert(t.successMsg);
        setFormData({ fullName: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="pt-20 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-500 pb-20">
            {/* 1. Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-950 text-white overflow-hidden mb-20">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500 rounded-full blur-[120px] -mr-40 -mt-40"></div>
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[120px] -ml-40 -mb-40"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 mb-8">
                        <Headphones size={18} className="text-blue-400" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{isEnglish ? "Patient Care Center" : "रोगी देखभाल केंद्र"}</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
                        {t.heroTitle}
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto font-medium opacity-80">
                        {t.heroSub}
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-16">
                    {/* 2. Contact Information Grid (4 Cols) */}
                    <div className="lg:col-span-5 space-y-12">
                        <div>
                            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4 uppercase tracking-tighter">{t.supportTitle}</h2>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">{t.supportSub}</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                            {/* Emergency */}
                            <div className="p-8 bg-red-50 dark:bg-red-900/10 rounded-[2.5rem] border border-red-100 dark:border-red-900/20 group hover:shadow-2xl transition-all">
                                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white mb-6 animate-pulse">
                                    <Phone size={24} />
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-xs mb-2">{t.emergencyTitle}</h4>
                                <p className="text-xl font-black text-red-600 tracking-tighter">+91 108</p>
                            </div>

                            {/* Reception */}
                            <div className="p-8 bg-blue-50 dark:bg-blue-900/10 rounded-[2.5rem] border border-blue-100 dark:border-blue-900/20 group hover:shadow-2xl transition-all">
                                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6">
                                    <Headphones size={24} />
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-xs mb-2">{t.receptionTitle}</h4>
                                <p className="text-lg font-black text-slate-900 dark:text-white tracking-tighter">+91 98765 43210</p>
                            </div>

                            {/* Email Support */}
                            <div className="p-8 bg-indigo-50 dark:bg-indigo-900/10 rounded-[2.5rem] border border-indigo-100 dark:border-indigo-900/20 group hover:shadow-2xl transition-all">
                                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mb-6">
                                    <Mail size={24} />
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-xs mb-2">{t.emailSupport}</h4>
                                <p className="text-sm font-black text-slate-900 dark:text-white break-words">support@healthcare.com</p>
                            </div>

                            {/* Location */}
                            <div className="p-8 bg-emerald-50 dark:bg-emerald-900/10 rounded-[2.5rem] border border-emerald-100 dark:border-emerald-900/20 group hover:shadow-2xl transition-all">
                                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-6">
                                    <MapPin size={24} />
                                </div>
                                <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-xs mb-2">{t.addressTitle}</h4>
                                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Main Medical Hub, New Delhi, India</p>
                            </div>
                        </div>

                        {/* Directions Map Placeholder */}
                        <div className="relative h-64 bg-slate-200 dark:bg-slate-800 rounded-[3rem] overflow-hidden group border-4 border-white dark:border-slate-900 shadow-xl">
                            <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt="Map" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button className="px-6 py-3 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl flex items-center gap-2">
                                    <NavigationIcon size={20} className="text-blue-500" />
                                    Get Directions
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* 3. Contact Form (7 Cols) */}
                    <div className="lg:col-span-7">
                        <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] p-8 md:p-12 shadow-2xl border border-gray-100 dark:border-white/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8">
                                <ShieldCheck size={40} className="text-blue-600/10" />
                            </div>

                            <div className="mb-12">
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">{t.formTitle}</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">{t.formSub}</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Full Name */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">{t.labelName}</label>
                                        <div className="relative">
                                            <input
                                                required
                                                type="text"
                                                placeholder={t.placeholderName}
                                                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/5 rounded-2xl px-6 py-4 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                                value={formData.fullName}
                                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    {/* Email */}
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">{t.labelEmail}</label>
                                        <div className="relative">
                                            <input
                                                required
                                                type="email"
                                                placeholder={t.placeholderEmail}
                                                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/5 rounded-2xl px-6 py-4 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Subject */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">{t.labelSubject}</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder={t.placeholderSubject}
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/5 rounded-2xl px-6 py-4 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    />
                                </div>

                                {/* Message */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">{t.labelMessage}</label>
                                    <textarea
                                        required
                                        rows="6"
                                        placeholder={t.placeholderMessage}
                                        className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-white/5 rounded-[2rem] px-6 py-6 text-slate-900 dark:text-white font-bold focus:ring-2 focus:ring-blue-500 transition-all outline-none resize-none"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-6 bg-blue-600 hover:bg-black text-white rounded-[2rem] font-black uppercase tracking-widest text-sm transition-all shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-3 group"
                                >
                                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    {t.submitBtn}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Support Banner */}
            <section className="container mx-auto px-4 mt-32">
                <div className="p-12 md:p-24 bg-slate-900 rounded-[4rem] relative overflow-hidden text-center text-white">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"></div>

                    <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight">
                            {isEnglish ? "Need Urgent Consultation?" : "तत्काल परामर्श की आवश्यकता है?"}
                        </h2>
                        <p className="text-xl text-slate-400 font-medium">
                            {isEnglish ? "Our experts are available for live video consultations anytime, anywhere." : "हमारे विशेषज्ञ किसी भी समय, कहीं भी लाइव वीडियो परामर्श के लिए उपलब्ध हैं।"}
                        </p>
                        <div className="pt-4">
                            <button className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 hover:text-white transition-all shadow-2xl flex items-center justify-center gap-3 mx-auto">
                                <Globe size={18} className="text-blue-500" />
                                Book Global Consultation
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
