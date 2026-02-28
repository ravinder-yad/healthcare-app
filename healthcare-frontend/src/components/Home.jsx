import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import {
  Activity,
  ArrowRight,
  Bone,
  Brain,
  CalendarCheck2,
  Clock3,
  Eye,
  Heart,
  HeartPulse,
  PhoneCall,
  Plus,
  Quote,
  Search,
  Star,
  Stethoscope,
  Users,
  Wallet
} from "lucide-react";

const CONTENT = {
  EN: {
    heroBadge: "Trusted By 10,000+ Families",
    heroTitle: "Your Health, Our Priority",
    heroDesc:
      "Advanced care, compassionate doctors, and seamless appointments. Everything your family needs for confident healthcare decisions.",
    ctaBook: "Book Appointment",
    ctaFind: "Find Doctor",
    stats: [
      { label: "Doctors", value: "500+" },
      { label: "Patients", value: "10k+" }
    ],
    whyTitle: "Why Choose Us",
    whyCards: [
      {
        title: "Advanced Equipment",
        desc: "Modern diagnostics and precision treatment under one roof.",
        icon: <Activity size={22} />
      },
      {
        title: "Expert Doctors",
        desc: "Experienced specialists delivering evidence-based care.",
        icon: <Users size={22} />
      },
      {
        title: "24/7 Service",
        desc: "Emergency and support teams available all day, every day.",
        icon: <Clock3 size={22} />
      },
      {
        title: "Affordable Care",
        desc: "Transparent pricing with quality outcomes and trust.",
        icon: <Wallet size={22} />
      }
    ],
    specialtiesTitle: "Our Specialties",
    specialties: [
      { name: "Cardiology", icon: <HeartPulse size={24} /> },
      { name: "Neurology", icon: <Brain size={24} /> },
      { name: "Dental", icon: <Stethoscope size={24} /> },
      { name: "Orthopedic", icon: <Bone size={24} /> },
      { name: "Eye Care", icon: <Eye size={24} /> },
      { name: "General Medicine", icon: <Heart size={24} /> }
    ],
    doctorsTitle: "Top Doctors",
    doctors: [
      {
        name: "Dr. Rajesh Kumar",
        role: "Cardiologist",
        rating: "4.9",
        img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Dr. Priya Sharma",
        role: "Neurologist",
        rating: "5.0",
        img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "Dr. Amit Patel",
        role: "Orthopedic",
        rating: "4.8",
        img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80"
      }
    ],
    testimonialsTitle: "What Patients Say",
    testimonials: [
      {
        name: "Suresh Meena",
        role: "Heart Care Patient",
        text: "From consultation to recovery, the team treated me with patience and clarity. I felt safe at every step.",
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Anita Devi",
        role: "Neurology Patient",
        text: "Fast appointment, clean facility, and excellent doctors. This is the first hospital where I felt genuinely heard.",
        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "Vikram Singh",
        role: "Orthopedic Patient",
        text: "My surgery and rehab plan were explained in simple language. Results were better than I expected.",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
      }
    ],
    blogsTitle: "Health Blogs",
    blogs: [
      {
        title: "5 Signs You Should Visit a Cardiologist",
        desc: "Early symptoms are often ignored. Learn when to seek timely specialist care.",
        img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80"
      },
      {
        title: "How to Build a Better Sleep Routine",
        desc: "Simple habits to improve sleep quality, immunity, and long-term wellness.",
        img: "https://images.unsplash.com/photo-1455642305367-68834a7f22f3?auto=format&fit=crop&w=900&q=80"
      },
      {
        title: "Preventive Tests You Should Not Skip",
        desc: "A practical age-wise checklist for annual tests and routine health screening.",
        img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
      }
    ],
    emergencyTitle: "Need Immediate Help?",
    emergencyDesc: "Our emergency desk is active 24/7 for critical care support.",
    callNow: "Call Now"
  },
  HI: {
    heroBadge: "10,000+ परिवारों का भरोसा",
    heroTitle: "आपका स्वास्थ्य, हमारी प्राथमिकता",
    heroDesc:
      "एडवांस्ड मेडिकल केयर, अनुभवी डॉक्टर और आसान अपॉइंटमेंट अनुभव। आपके परिवार के लिए भरोसेमंद हेल्थकेयर।",
    ctaBook: "अपॉइंटमेंट बुक करें",
    ctaFind: "डॉक्टर खोजें",
    stats: [
      { label: "डॉक्टर", value: "500+" },
      { label: "मरीज", value: "10k+" }
    ],
    whyTitle: "हमें क्यों चुनें",
    whyCards: [
      {
        title: "एडवांस्ड उपकरण",
        desc: "मॉडर्न डायग्नोस्टिक्स और सटीक इलाज एक ही जगह।",
        icon: <Activity size={22} />
      },
      {
        title: "विशेषज्ञ डॉक्टर",
        desc: "अनुभवी स्पेशलिस्ट्स द्वारा भरोसेमंद उपचार।",
        icon: <Users size={22} />
      },
      {
        title: "24/7 सेवा",
        desc: "इमरजेंसी और सपोर्ट टीम हर समय उपलब्ध।",
        icon: <Clock3 size={22} />
      },
      {
        title: "किफायती इलाज",
        desc: "ट्रांसपेरेंट प्राइसिंग के साथ क्वालिटी केयर।",
        icon: <Wallet size={22} />
      }
    ],
    specialtiesTitle: "हमारी विशेषज्ञताएं",
    specialties: [
      { name: "कार्डियोलॉजी", icon: <HeartPulse size={24} /> },
      { name: "न्यूरोलॉजी", icon: <Brain size={24} /> },
      { name: "डेंटल", icon: <Stethoscope size={24} /> },
      { name: "ऑर्थोपेडिक", icon: <Bone size={24} /> },
      { name: "नेत्र देखभाल", icon: <Eye size={24} /> },
      { name: "जनरल मेडिसिन", icon: <Heart size={24} /> }
    ],
    doctorsTitle: "टॉप डॉक्टर",
    doctors: [
      {
        name: "डॉ. राजेश कुमार",
        role: "कार्डियोलॉजिस्ट",
        rating: "4.9",
        img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "डॉ. प्रिया शर्मा",
        role: "न्यूरोलॉजिस्ट",
        rating: "5.0",
        img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "डॉ. अमित पटेल",
        role: "ऑर्थोपेडिक",
        rating: "4.8",
        img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=80"
      }
    ],
    testimonialsTitle: "मरीजों की राय",
    testimonials: [
      {
        name: "सुरेश मीणा",
        role: "हार्ट केयर मरीज",
        text: "कंसल्टेशन से लेकर रिकवरी तक हर चरण में मुझे स्पष्ट और भरोसेमंद मदद मिली।",
        img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "अनीता देवी",
        role: "न्यूरोलॉजी मरीज",
        text: "तेज अपॉइंटमेंट, साफ-सुथरी सुविधा और शानदार डॉक्टर। अनुभव बहुत अच्छा रहा।",
        img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80"
      },
      {
        name: "विक्रम सिंह",
        role: "ऑर्थोपेडिक मरीज",
        text: "सर्जरी और रिकवरी प्लान आसान भाषा में समझाया गया। रिजल्ट उम्मीद से बेहतर थे।",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
      }
    ],
    blogsTitle: "हेल्थ ब्लॉग्स",
    blogs: [
      {
        title: "कार्डियोलॉजिस्ट को कब दिखाएं",
        desc: "दिल से जुड़े शुरुआती संकेतों को समझें और समय पर इलाज लें।",
        img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80"
      },
      {
        title: "बेहतर नींद की आदतें",
        desc: "इम्यूनिटी और ऊर्जा बढ़ाने के लिए आसान स्लीप रूटीन टिप्स।",
        img: "https://images.unsplash.com/photo-1455642305367-68834a7f22f3?auto=format&fit=crop&w=900&q=80"
      },
      {
        title: "जरूरी प्रिवेंटिव टेस्ट",
        desc: "उम्र के अनुसार वार्षिक चेकअप और जरूरी स्क्रीनिंग की सूची।",
        img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
      }
    ],
    emergencyTitle: "तुरंत मदद चाहिए?",
    emergencyDesc: "क्रिटिकल केयर के लिए हमारी इमरजेंसी टीम 24/7 उपलब्ध है।",
    callNow: "अभी कॉल करें"
  }
};

const Home = ({ language }) => {
  const t = CONTENT[language] || CONTENT.EN;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % t.testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [t.testimonials.length]);

  return (
    <div className="home-cinematic bg-white text-slate-900 dark:bg-[#020617] dark:text-slate-100">
      <section className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-white py-24 pt-36 dark:from-[#071326] dark:via-[#081731] dark:to-[#020617]">
        <div className="absolute -top-14 left-12 animate-float rounded-full bg-white/80 p-3 text-emerald-500 shadow-xl dark:bg-slate-900/70">
          <HeartPulse size={22} />
        </div>
        <div className="absolute right-12 top-20 animate-float-delayed rounded-full bg-white/80 p-3 text-blue-500 shadow-xl dark:bg-slate-900/70">
          <Plus size={22} />
        </div>

        <div className="w-full grid gap-10 px-4 sm:px-6 lg:px-12 xl:px-16 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-700 backdrop-blur dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300">
              {t.heroBadge}
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-black leading-tight md:text-6xl">{t.heroTitle}</h1>
              <p className="max-w-xl text-lg text-slate-600 dark:text-slate-300">{t.heroDesc}</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="#"
                className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white"
              >
                <CalendarCheck2 size={18} />
                {t.ctaBook}
              </Link>
              <Link
                to="#doctors"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white/80 px-7 py-3.5 text-sm font-bold text-slate-800 backdrop-blur hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
              >
                <Search size={18} />
                {t.ctaFind}
              </Link>
            </div>

            <div className="grid max-w-md grid-cols-2 gap-4">
              {t.stats.map((item) => (
                <div key={item.label} className="glass-panel rounded-2xl p-4 text-center">
                  <div className="text-2xl font-black text-blue-600 dark:text-blue-300">{item.value}</div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-panel overflow-hidden rounded-[2rem] p-2 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=80"
                alt="Professional doctor"
                className="h-[520px] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black md:text-5xl">{t.whyTitle}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.whyCards.map((card) => (
              <article
                key={card.title}
                className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-blue-100 p-3 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                  {card.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold">{card.title}</h3>
                <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{card.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-slate-900/50">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black md:text-5xl">{t.specialtiesTitle}</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {t.specialties.map((item) => (
              <article
                key={item.name}
                className="group rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-slate-800 dark:text-slate-200">
                  {item.icon}
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wide">{item.name}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="doctors" className="py-20">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-black md:text-5xl">{t.doctorsTitle}</h2>
            <Link to="#" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">
              View All
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {t.doctors.map((doctor) => (
              <article
                key={doctor.name}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="overflow-hidden">
                  <img
                    src={doctor.img}
                    alt={doctor.name}
                    className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-4 p-6">
                  <div>
                    <h3 className="text-xl font-bold">{doctor.name}</h3>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">{doctor.role}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <Star size={16} className="text-amber-500" fill="currentColor" />
                    {doctor.rating}
                  </div>
                  <button className="w-full rounded-xl bg-blue-600 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700">
                    Book Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="stories" className="bg-slate-50 py-20 dark:bg-slate-900/40">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black md:text-5xl">{t.testimonialsTitle}</h2>
          </div>

          <div className="relative mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-xl dark:bg-slate-900 md:p-12">
            <Quote size={40} className="mb-6 text-blue-500/30" />
            <div className="min-h-[180px]">
              {t.testimonials.map((item, index) => (
                <div key={item.name} className={activeSlide === index ? "block" : "hidden"}>
                  <p className="text-xl leading-relaxed text-slate-700 dark:text-slate-200 md:text-2xl">"{item.text}"</p>
                  <div className="mt-8 flex items-center gap-4">
                    <img src={item.img} alt={item.name} className="h-14 w-14 rounded-full object-cover" />
                    <div>
                      <h3 className="font-bold">{item.name}</h3>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-300">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setActiveSlide((prev) => (prev === 0 ? t.testimonials.length - 1 : prev - 1))}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 hover:border-blue-500 dark:border-slate-700"
                aria-label="Previous testimonial"
              >
                <ArrowRight size={16} className="rotate-180" />
              </button>

              <div className="flex items-center gap-2">
                {t.testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2.5 rounded-full ${activeSlide === index ? "w-8 bg-blue-600" : "w-2.5 bg-slate-300 dark:bg-slate-700"}`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setActiveSlide((prev) => (prev + 1) % t.testimonials.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 hover:border-blue-500 dark:border-slate-700"
                aria-label="Next testimonial"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black md:text-5xl">{t.blogsTitle}</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {t.blogs.map((blog) => (
              <article
                key={blog.title}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <img src={blog.img} alt={blog.title} className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="space-y-4 p-6">
                  <h3 className="text-xl font-bold leading-snug">{blog.title}</h3>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{blog.desc}</p>
                  <Link to="#" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">
                    Read More
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-red-600 py-16 text-white md:py-20">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-16 text-center">
          <h2 className="text-3xl font-black md:text-5xl">{t.emergencyTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-red-100">{t.emergencyDesc}</p>
          <a
            href="tel:108"
            className="emergency-button mt-8 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-xl font-black text-red-600"
          >
            <PhoneCall size={24} />
            {t.callNow} 108
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
