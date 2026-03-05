import React, { useState, useMemo } from 'react';
import {
    Search,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Clock,
    Tag,
    Calendar,
    MessageCircle,
    Share2,
    Bookmark
} from 'lucide-react';
import { storiesData } from '../data/storiesData';

const Stories = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const filteredStories = useMemo(() => {
        return storiesData.filter(story =>
            story.title.EN.toLowerCase().includes(searchTerm.toLowerCase()) ||
            story.title.HI.includes(searchTerm) ||
            story.category.EN.toLowerCase().includes(searchTerm.toLowerCase()) ||
            story.category.HI.includes(searchTerm)
        );
    }, [searchTerm]);

    const totalPages = Math.ceil(filteredStories.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentStories = filteredStories.slice(startIndex, startIndex + itemsPerPage);

    const t = {
        EN: {
            heading: "Stories & Health Insights",
            subheading: "Real patient success stories, medical breakthroughs, and wellness tips from our expert team.",
            searchPlaceholder: "Search stories by title or category...",
            readMore: "Read Full Story",
            noResults: "No stories found matching your search.",
            previous: "Previous",
            next: "Next",
            page: "Page",
            of: "of"
        },
        HI: {
            heading: "कहानियां और स्वास्थ्य अंतर्दृष्टि",
            subheading: "वास्तविक रोगी की सफलता की कहानियां, चिकित्सा सफलताएं, और हमारी विशेषज्ञ टीम से कल्याण सुझाव।",
            searchPlaceholder: "शीर्षक या श्रेणी के आधार पर कहानियां खोजें...",
            readMore: "पूरी कहानी पढ़ें",
            noResults: "आपकी खोज से मेल खाने वाली कोई कहानी नहीं मिली।",
            previous: "पिछला",
            next: "अगला",
            page: "पृष्ठ",
            of: "का"
        }
    }[language];

    return (
        <div className="pt-20 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-500 pb-20">
            {/* 1. Header Section */}
            <section className="relative py-24 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-950 text-white overflow-hidden mb-12">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px] -mr-20 -mt-20"></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[120px] -ml-20 -mb-20"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 mb-8">
                        <MessageCircle size={18} className="text-blue-400" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{isEnglish ? "Patient Success & Blogs" : "रोगी की सफलता और ब्लॉग"}</span>
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
                        {t.heading}
                    </h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto font-medium opacity-80 mb-12">
                        {t.subheading}
                    </p>

                    <div className="max-w-xl mx-auto relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-500"></div>
                        <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-2xl p-1 border border-white/10">
                            <div className="pl-4 text-slate-400">
                                <Search size={20} />
                            </div>
                            <input
                                type="text"
                                placeholder={t.searchPlaceholder}
                                className="w-full bg-transparent border-none focus:ring-0 py-4 px-4 text-slate-900 dark:text-white font-bold"
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Content Grid */}
            <div className="container mx-auto px-4">
                {currentStories.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {currentStories.map((story) => (
                            <article key={story.id} className="group bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
                                <div className="relative aspect-video overflow-hidden">
                                    <img
                                        src={story.image}
                                        alt={story.title.EN}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                                            {isEnglish ? story.category.EN : story.category.HI}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                        <button className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-xl hover:text-blue-600 transition-colors">
                                            <Bookmark size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className="p-8 flex flex-col flex-1">
                                    <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar size={14} />
                                            {isEnglish ? story.date.EN : story.date.HI}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={14} />
                                            5 Min Read
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight mb-4 group-hover:text-blue-600 transition-colors line-clamp-2">
                                        {isEnglish ? story.title.EN : story.title.HI}
                                    </h3>

                                    <p className="text-slate-600 dark:text-slate-400 font-medium text-sm leading-relaxed mb-8 line-clamp-3">
                                        {isEnglish ? story.description.EN : story.description.HI}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between">
                                        <button className="flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] text-blue-600 group/btn">
                                            {t.readMore}
                                            <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                                        </button>
                                        <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                                            <Share2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[3rem] border border-gray-100 dark:border-white/5">
                        <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                            {t.noResults}
                        </h3>
                    </div>
                )}

                {/* 3. Pagination Controls */}
                {totalPages > 1 && (
                    <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className={`p-4 rounded-2xl border flex items-center gap-2 font-black text-xs uppercase tracking-widest transition-all ${currentPage === 1 ? 'opacity-50 cursor-not-allowed border-gray-200 text-gray-400' : 'border-blue-100 dark:border-white/10 text-slate-900 dark:text-white hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-xl shadow-transparent hover:shadow-blue-500/20'}`}
                            >
                                <ChevronLeft size={18} />
                                {t.previous}
                            </button>

                            <div className="flex items-center gap-2 px-6">
                                <span className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                                    {t.page} <span className="text-slate-900 dark:text-white font-black">{currentPage}</span> {t.of} {totalPages}
                                </span>
                            </div>

                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className={`p-4 rounded-2xl border flex items-center gap-2 font-black text-xs uppercase tracking-widest transition-all ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed border-gray-200 text-gray-400' : 'border-blue-100 dark:border-white/10 text-slate-900 dark:text-white hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-xl shadow-transparent hover:shadow-blue-500/20'}`}
                            >
                                {t.next}
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* 4. Newsletter Section */}
            <section className="container mx-auto px-4 mt-32">
                <div className="bg-[#0a0f1d] rounded-[4rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-[100px] -ml-32 -mb-32"></div>

                    <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                        <h2 className="text-3xl md:text-5xl font-black leading-tight uppercase tracking-tighter">
                            {isEnglish ? "Stay Updated with Health Tips" : "स्वास्थ्य युक्तियों से अपडेट रहें"}
                        </h2>
                        <p className="text-lg text-blue-100 opacity-60 font-medium">
                            {isEnglish ? "Subscribe to our health magazine and get the latest breakthroughs directly in your inbox." : "हमारी स्वास्थ्य पत्रिका की सदस्यता लें और सीधे अपने इनबॉक्स में नवीनतम सफलताएं प्राप्त करें।"}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                            <input
                                type="email"
                                placeholder={isEnglish ? "Enter your email" : "अपना ईमेल दर्ज करें"}
                                className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 dark:text-white font-bold"
                            />
                            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-blue-500/25">
                                {isEnglish ? "Subscribe" : "सदस्यता लें"}
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Stories;
