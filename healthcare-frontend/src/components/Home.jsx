import React from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  Clock3,
  HeartPulse,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Star,
  Stethoscope,
  UsersRound,
  ChevronRight,
  Play,
  Award,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

const Home = ({ language = "EN" }) => {
  const isEnglish = language === "EN";

  const content = {
    EN: {
      heroTitle: "Exceptional Care for Your Family's Health",
      heroDesc: "Connecting you with top-tier medical specialists through advanced digital platforms. Your journey to wellness starts here with 24/7 dedicated support.",
      heroCTA1: "Book Appointment",
      heroCTA2: "Emergency Call",
      whyChooseTitle: "Why Choose Us?",
      whyChooseDesc: "We provide world-class healthcare with a focus on patient experience and clinical excellence.",
      benefits: [
        { title: "24/7 Support", desc: "Round-the-clock emergency and medical assistance.", icon: Clock3 },
        { title: "Expert Doctors", desc: "Consult with highly qualified and experienced specialists.", icon: Stethoscope },
        { title: "Advanced Tech", desc: "Utilizing the latest medical technology for precise diagnosis.", icon: Activity },
        { title: "Safe Care", desc: "Prioritizing patient safety with international health standards.", icon: ShieldCheck },
      ],
      specialtiesTitle: "Specialties We Cover",
      specialties: [
        { name: "Cardiology", desc: "Heart health and vascular surgery." },
        { name: "Neurology", desc: "Brain and nervous system care." },
        { name: "Orthopedics", desc: "Joint and bone specialist services." },
        { name: "Pediatrics", desc: "Compassionate child healthcare." },
        { name: "Dermatology", desc: "Comprehensive skin and hair care." },
        { name: "Oncology", desc: "Advanced cancer treatment solutions." },
      ],
      doctorsTitle: "Top Doctors",
      doctors: [
        { name: "Dr. Sarah Johnson", specialty: "Cardiologist", rating: 4.9, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
        { name: "Dr. Michael Chen", specialty: "Neurologist", rating: 4.8, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael" },
        { name: "Dr. Priya Patel", specialty: "Pediatrician", rating: 5.0, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya" },
        { name: "Dr. James Wilson", specialty: "Orthopedic", rating: 4.7, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
      ],
      testimonialsTitle: "What Patients Say",
      testimonials: [
        { name: "Rahul Sharma", text: "The service here is impeccable. The doctors are very professional and caring.", role: "Patient" },
        { name: "Anita Devi", text: "I received excellent treatment for my surgery. Highly recommended hospital.", role: "Cardiac Patient" },
      ],
      blogsTitle: "Health Tips & Articles",
      blogs: [
        { title: "10 Tips for Heart Health", date: "Oct 12, 2024", category: "Wellness" },
        { title: "Understanding Diabetes", date: "Oct 15, 2024", category: "Guide" },
        { title: "Benefits of Yoga", date: "Oct 18, 2024", category: "Lifestyle" },
      ],
      helpTitle: "Need Help?",
      helpDesc: "In case of any emergency or query, reach out to our 24/7 help desk.",
      helpCTA: "Contact Emergency",
    },
    HI: {
      heroTitle: "आपके परिवार के स्वास्थ्य के लिए असाधारण देखभाल",
      heroDesc: "उन्नत डिजिटल प्लेटफॉर्म के माध्यम से आपको शीर्ष स्तर के चिकित्सा विशेषज्ञों से जोड़ना। कल्याण की आपकी यात्रा यहाँ 24/7 समर्पित समर्थन के साथ शुरू होती है।",
      heroCTA1: "अपॉइंटमेंट लें",
      heroCTA2: "आपातकालीन कॉल",
      whyChooseTitle: "हमें क्यों चुनें?",
      whyChooseDesc: "हम रोगी के अनुभव और नैदानिक ​​उत्कृष्टता पर ध्यान देने के साथ विश्व स्तरीय स्वास्थ्य सेवा प्रदान करते हैं।",
      benefits: [
        { title: "24/7 सहायता", desc: "चोबीस घंटे आपातकालीन और चिकित्सा सहायता।", icon: Clock3 },
        { title: "विशेषज्ञ डॉक्टर", desc: "अत्यधिक योग्य और अनुभवी विशेषज्ञों से परामर्श करें।", icon: Stethoscope },
        { title: "उन्नत तकनीक", desc: "सटीक निदान के लिए नवीनतम चिकित्सा तकनीक का उपयोग करना।", icon: Activity },
        { title: "सुरक्षित देखभाल", desc: "अंतरराष्ट्रीय स्वास्थ्य मानकों के साथ रोगी सुरक्षा को प्राथमिकता देना।", icon: ShieldCheck },
      ],
      specialtiesTitle: "हमारी विशेषज्ञताएं",
      specialties: [
        { name: "कार्डियोलॉजी", desc: "हृदय स्वास्थ्य और संवहनी सर्जरी।" },
        { name: "न्यूरोलॉजी", desc: "मस्तिष्क और तंत्रिका तंत्र की देखभाल।" },
        { name: "ऑर्थोपेडिक्स", desc: "जोड़ और हड्डी विशेषज्ञ सेवाएं।" },
        { name: "पीडियाट्रिक्स", desc: "दयालु बाल स्वास्थ्य सेवा।" },
        { name: "डर्मेटोलॉजी", desc: "व्यापक त्वचा और बालों की देखभाल।" },
        { name: "ऑन्कोलॉजी", desc: "उन्नत कैंसर उपचार समाधान।" },
      ],
      doctorsTitle: "शीर्ष डॉक्टर्स",
      doctors: [
        { name: "डॉ. सारा जॉनसन", specialty: "हृदय रोग विशेषज्ञ", rating: 4.9, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
        { name: "डॉ. माइकल चेन", specialty: "न्यूरोलॉजिस्ट", rating: 4.8, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael" },
        { name: "डॉ. प्रिया पटेल", specialty: "बाल रोग विशेषज्ञ", rating: 5.0, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya" },
        { name: "डॉ. जेम्स विल्सन", specialty: "ऑर्थोपेडिक", rating: 4.7, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
      ],
      testimonialsTitle: "मरीजों की राय",
      testimonials: [
        { name: "राहुल शर्मा", text: "यहाँ की सेवा त्रुटिहीन है। डॉक्टर बहुत पेशेवर और देखभाल करने वाले हैं।", role: "मरीज" },
        { name: "अनीता देवी", text: "मुझे अपनी सर्जरी के लिए उत्कृष्ट उपचार मिला। अत्यधिक अनुशंसित अस्पताल।", role: "हृदय मरीज" },
      ],
      blogsTitle: "स्वास्थ्य सुझाव और लेख",
      blogs: [
        { title: "हृदय स्वास्थ्य के लिए 10 सुझाव", date: "12 अक्टूबर, 2024", category: "कल्याण" },
        { title: "मधुमेह को समझना", date: "15 अक्टूबर, 2024", category: "मार्गदर्शिका" },
        { title: "योग के लाभ", date: "18 अक्टूबर, 2024", category: "जीवनशैली" },
      ],
      helpTitle: "क्या आपको मदद चाहिए?",
      helpDesc: "किसी भी आपात स्थिति या पूछताछ के मामले में, हमारे 24/7 हेल्प डेस्क से संपर्क करें।",
      helpCTA: "आपातकालीन संपर्क",
    }
  };

  const t = content[language];

  return (
    <main className="bg-white dark:bg-slate-950 transition-colors duration-500">
      {/* 1. Welcome Section (Hero) */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 text-blue-500">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50/50 to-transparent dark:from-blue-900/20 pointer-events-none"></div>
          <div className="absolute -top-[10%] -right-[5%] w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-[20%] w-[300px] h-[300px] bg-indigo-400/10 rounded-full blur-3xl animate-bounce duration-slow"></div>
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-6 border border-blue-200 dark:border-blue-800">
                <BadgeCheck size={14} />
                <span>Trusted Healthcare Partner</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[1.1] mb-6">
                {t.heroTitle}
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
                {t.heroDesc}
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2 group cursor-pointer">
                  <CalendarCheck2 size={20} />
                  {t.heroCTA1}
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-100 dark:border-slate-800 rounded-2xl font-bold hover:border-blue-600 dark:hover:border-blue-500 transition-all flex items-center gap-2 group cursor-pointer">
                  <PhoneCall size={20} className="text-blue-600" />
                  {t.heroCTA2}
                </button>
              </div>
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-100" />
                  ))}
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold border-2 border-white dark:border-slate-900">
                    +2k
                  </div>
                </div>
                <div className="text-sm font-medium text-slate-500">
                  <span className="text-slate-900 dark:text-white font-bold">5,000+</span> Happy Patients this month
                </div>
              </div>
            </div>
            <div className="relative lg:block hidden">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800 rotate-2 hover:rotate-0 transition-transform duration-500 bg-slate-100">
                <img src="https://images.unsplash.com/photo-1631217816660-ad35d9799627?auto=format&fit=crop&q=80&w=800" alt="Medical Professional" className="w-full h-auto object-cover aspect-[4/5]" />
                <div className="absolute inset-x-0 bottom-0 p-8 pt-20 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="p-4 glass rounded-2xl border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                        <Play size={20} fill="currentColor" />
                      </div>
                      <div>
                        <p className="text-white font-bold">Watch Video Tour</p>
                        <p className="text-white/60 text-xs">See our modern facilities</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating Cards */}
              <div className="absolute top-[20%] -left-[15%] z-20 glass p-5 rounded-2xl shadow-xl animate-bounce duration-[4000ms]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                    <Stethoscope className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-slate-900 dark:text-white font-black text-sm">Top Specialists</h4>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Available Now</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-[10%] -right-[5%] z-20 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-xl border border-slate-100 dark:border-white/10">
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/40 rounded-lg">
                    <Star className="text-amber-500 fill-amber-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-slate-900 dark:text-white font-black text-sm">Patient Reviews</h4>
                    <div className="flex items-center gap-1 text-emerald-500 text-xs font-black">
                      <Plus className="w-3 h-3" /> 24% Improvement
                    </div>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 w-[85%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us? */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
              {t.whyChooseTitle}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 font-medium font-bold">
              {t.whyChooseDesc}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="group p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                  <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Icon size={28} className="text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Specialties We Cover */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
                {t.specialtiesTitle}
              </h2>
              <div className="w-24 h-2 bg-blue-600 rounded-full"></div>
            </div>
            <button className="flex items-center gap-2 font-black text-blue-600 hover:text-blue-700 transition-colors cursor-pointer">
              View All Departments <ArrowRight size={20} />
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.specialties.map((spec, i) => (
              <div key={i} className="p-8 glass rounded-3xl border border-slate-100 dark:border-white/10 hover:border-blue-300 dark:hover:border-blue-500/30 transition-all flex flex-col justify-between group cursor-pointer shadow-lg hover:shadow-blue-500/5">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                    {spec.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    {spec.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Explore Now</span>
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-45">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Top Doctors */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600 rounded-full -ml-20 -mb-20 blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white">
              {t.doctorsTitle}
            </h2>
            <Link to="/doctors" className="flex items-center gap-2 font-black text-blue-400 hover:text-blue-300 transition-colors cursor-pointer">
              View All Doctors <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.doctors.map((doc, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700/50 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all shadow-xl">
                <div className="aspect-square relative overflow-hidden bg-slate-700">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 py-1 px-3 glass rounded-full flex items-center gap-1.5 text-xs font-black text-white">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    {doc.rating}
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-black text-white mb-1">{doc.name}</h3>
                  <p className="text-sm font-bold text-blue-400 mb-4">{doc.specialty}</p>
                  <button className="w-full py-3 rounded-xl bg-slate-700 hover:bg-blue-600 text-white font-bold transition-all flex items-center justify-center gap-2 cursor-pointer">
                    <CalendarCheck2 size={16} />
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What Patients Say */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30">
                <MessageCircle size={24} />
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
                {t.testimonialsTitle}
              </h2>
              <p className="text-slate-600 dark:text-slate-400 font-bold mb-8">
                Don't just take our word for it. Here's what our patients have to say about their experience.
              </p>
              <div className="flex gap-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center flex-1">
                  <p className="text-2xl font-black text-blue-600">50K+</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Happy Patients</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-center flex-1">
                  <p className="text-2xl font-black text-emerald-500">4.9/5</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Average Rating</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
              {t.testimonials.map((test, i) => (
                <div key={i} className="p-8 bg-blue-50 dark:bg-blue-900/20 rounded-[2.5rem] relative group border border-blue-100 dark:border-blue-800 shadow-sm hover:shadow-blue-500/5 transition-all">
                  <div className="mb-6 flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={16} className="text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 italic text-lg mb-8 leading-relaxed font-medium">
                    "{test.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-200 dark:bg-blue-800 overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${test.name}`} alt={test.name} />
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 dark:text-white">{test.name}</h4>
                      <p className="text-xs font-bold text-blue-600 dark:text-blue-400">{test.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Health Tips & Articles */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
                {t.blogsTitle}
              </h2>
              <div className="w-24 h-2 bg-pink-500 rounded-full"></div>
            </div>
            <Link to="/stories" className="flex items-center gap-2 font-black text-pink-600 hover:text-pink-700 transition-colors cursor-pointer">
              View All Insights <ArrowRight size={20} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.blogs.map((blog, i) => (
              <article key={i} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer">
                <div className="aspect-video relative overflow-hidden bg-slate-100 dark:bg-slate-700">
                  <img src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&q=80&w=600`} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white dark:bg-slate-900 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-lg">
                      {blog.category}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-4 uppercase tracking-widest">
                    <CalendarCheck2 size={14} />
                    {blog.date}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors">
                    {blog.title}
                  </h3>
                  <button className="flex items-center gap-2 font-black text-sm text-slate-900 dark:text-white group/btn">
                    Read More <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Need Help? (Emergency Section) */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-blue-600 rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)]">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-[-20deg] translate-x-1/2"></div>
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 text-white">
              <div className="max-w-2xl text-center lg:text-left">
                <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                  {t.helpTitle}
                </h2>
                <p className="text-blue-100 text-lg font-bold opacity-90 leading-relaxed">
                  {t.helpDesc}
                </p>
                <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md">
                      <PhoneCall size={24} />
                    </div>
                    <div>
                      <p className="text-blue-200 text-xs font-bold uppercase tracking-widest">Emergency Line</p>
                      <p className="text-white text-xl font-black">+91 98765 43210</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-md">
                      <MessageCircle size={24} />
                    </div>
                    <div>
                      <p className="text-blue-200 text-xs font-bold uppercase tracking-widest">WhatsApp Chat</p>
                      <p className="text-white text-xl font-black">+91 91234 56789</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 w-full sm:w-auto">
                <button className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all shadow-xl flex items-center justify-center gap-3 group cursor-pointer">
                  <PhoneCall size={20} />
                  {t.helpCTA}
                </button>
                <div className="text-center">
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest leading-relaxed">Available 24 Hours • 7 Days a Week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Stay Connected (Handled by global Footer) */}
      <section className="py-12 border-t border-slate-100 dark:border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-8 py-6 px-10 glass rounded-[2rem] border border-blue-100 dark:border-blue-900/40 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center text-blue-600">
                <Award size={20} />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">NABH Accredited</span>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block"></div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center text-blue-600">
                <BookOpen size={20} />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">ISO 9001 Certified</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

// Helper for 'Plus' Icon not in lucide-react (using custom svg)
const Plus = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default Home;

