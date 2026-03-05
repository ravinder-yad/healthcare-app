import React, { useState } from 'react';
import {
    User as UserIcon,
    Stethoscope,
    HeartPulse,
    Camera as CameraIcon,
    ChevronRight,
    ArrowLeft,
    CheckCircle2,
    ShieldCheck,
} from 'lucide-react';

// --- Sub-components ---

const DoctorForm = ({ t }) => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-600"></span>
                Personal Information
            </h4>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.name}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.age}</label>
                        <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                    </div>
                    <div className="space-y-4">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.gender}</label>
                        <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all">
                            <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-600"></span>
                Professional Details
            </h4>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.experience}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.speciality}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.degree}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.fees}</label>
                    <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.workingDays}</label>
                    <input required type="text" placeholder="Mon - Sat" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.workingTime}</label>
                    <input required type="text" placeholder="9 AM - 6 PM" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
            </div>
            <div className="space-y-4 mt-8">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.hospitalAddress}</label>
                <textarea required rows="2" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"></textarea>
            </div>
        </div>

        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-blue-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-600"></span>
                Contact & About
            </h4>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.email}</label>
                    <input required type="email" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.phone}</label>
                    <input required type="tel" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" />
                </div>
            </div>
            <div className="space-y-4 mt-8">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.about}</label>
                <textarea required rows="4" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-[2rem] px-6 py-6 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"></textarea>
            </div>
        </div>

        <div className="p-12 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[3rem] flex flex-col items-center gap-6 text-center group hover:border-blue-500 transition-all duration-500 cursor-pointer bg-slate-50/50 dark:bg-slate-800/20">
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                <CameraIcon size={40} />
            </div>
            <div>
                <p className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-sm mb-2">{t.uploadTitle}</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">JPG, PNG up to 5MB</p>
            </div>
        </div>
    </div>
);

const UserForm = ({ t }) => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-indigo-600"></span>
                Basic Information
            </h4>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.name}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.age}</label>
                        <input required type="number" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all" />
                    </div>
                    <div className="space-y-4">
                        <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.gender}</label>
                        <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all">
                            <option>Male</option><option>Female</option><option>Other</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-indigo-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-indigo-600"></span>
                Contact & Location
            </h4>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.email}</label>
                    <input required type="email" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.phone}</label>
                    <input required type="tel" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 transition-all" />
                </div>
            </div>
            <div className="space-y-4 mt-8">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.address}</label>
                <textarea required rows="3" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-[2rem] px-6 py-6 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition-all"></textarea>
            </div>
        </div>
    </div>
);

const PatientForm = ({ t }) => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-rose-600"></span>
                Patient Identification
            </h4>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.fName}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.lName}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.dob}</label>
                    <input required type="date" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.gender}</label>
                    <select className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all">
                        <option>Male</option><option>Female</option><option>Other</option>
                    </select>
                </div>
            </div>
        </div>

        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-rose-600"></span>
                Address & Contact
            </h4>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.state}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.city}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.zip}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.phone}</label>
                    <input required type="tel" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.email}</label>
                    <input required type="email" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
            </div>
        </div>

        <div>
            <h4 className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 mb-8 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-rose-600"></span>
                Medical History
            </h4>
            <div className="space-y-4">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.disease}</label>
                <textarea required rows="3" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-[2rem] px-6 py-6 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 outline-none resize-none transition-all"></textarea>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.prefDate}</label>
                    <input required type="date" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.prefDoctor}</label>
                    <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.relation}</label>
                    <input required type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.aadhar}</label>
                    <input required type="text" placeholder="XXXX XXXX XXXX" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.reports}</label>
                    <input type="text" placeholder="Drive Link or Reference Number" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400 px-2">{t.prevDoctors}</label>
                    <input type="text" className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl px-6 py-4 font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 transition-all" />
                </div>
            </div>
        </div>
    </div>
);

// --- Main Component ---

const Register = ({ language = 'EN' }) => {
    const isEnglish = language === 'EN';
    const [role, setRole] = useState(null); // 'doctor', 'user', 'patient'
    const [step, setStep] = useState(1); // 1: Selection, 2: Form
    const [submitted, setSubmitted] = useState(false);

    // --- Translation Dictionary ---
    const t = {
        EN: {
            title: "Join Our Healthcare Network",
            subtitle: "Choose your role to get started with the right platform experience.",
            doctorRole: "Doctor",
            userRole: "Regular User",
            patientRole: "Patient",
            doctorDesc: "For medical professionals to manage practice and patients.",
            userDesc: "For general health tracking and hospital services.",
            patientDesc: "For those seeking specialized care and appointment management.",
            backBtn: "Back",
            submitBtn: "Complete Registration",
            successTitle: "Registration Successful!",
            successSub: "Your account is being reviewed. We'll contact you shortly.",
            homeBtn: "Return to Home",
            uploadTitle: "Upload Image",
            name: "Full Name",
            fName: "First Name",
            lName: "Last Name",
            age: "Age",
            gender: "Gender",
            email: "Email Address",
            phone: "Phone Number",
            address: "Address",
            state: "State",
            city: "City",
            zip: "Zip/Pin Code",
            experience: "Years of Experience",
            speciality: "Medical Speciality",
            degree: "Medical Degree(s)",
            fees: "Consultation Fees (₹)",
            workingDays: "Working Days",
            workingTime: "Working Hours",
            hospitalAddress: "Clinic/Hospital Address",
            about: "About Yourself (Professional Summary)",
            dob: "Date of Birth",
            disease: "Symptoms / Disease History",
            prefDate: "Preferred Checkup Date",
            prefDoctor: "Doctor Preference (Optional)",
            relation: "Relation to Patient",
            aadhar: "Aadhar Card Number",
            reports: "Previous Medical Reports (URL/Ref)",
            prevDoctors: "Previous Doctors Visited"
        },
        HI: {
            title: "हमारे स्वास्थ्य नेटवर्क से जुड़ें",
            subtitle: "सही प्लेटफ़ॉर्म अनुभव के साथ शुरुआत करने के लिए अपनी भूमिका चुनें।",
            doctorRole: "डॉक्टर",
            userRole: "नियमित उपयोगकर्ता",
            patientRole: "मरीज",
            doctorDesc: "चिकित्सा पेशेवरों के लिए अभ्यास और मरीजों का प्रबंधन करने के लिए।",
            userDesc: "सामान्य स्वास्थ्य ट्रैकिंग और अस्पताल सेवाओं के लिए।",
            patientDesc: "विशेष देखभाल और अपॉइंटमेंट प्रबंधन चाहने वालों के लिए।",
            backBtn: "पीछे",
            submitBtn: "पंजीकरण पूरा करें",
            successTitle: "पंजीकरण सफल रहा!",
            successSub: "आपके खाते की समीक्षा की जा रही है। हम जल्द ही आपसे संपर्क करेंगे।",
            homeBtn: "होम पर लौटें",
            uploadTitle: "छवि अपलोड करें",
            name: "पूरा नाम",
            fName: "पहला नाम",
            lName: "अंतिम नाम",
            age: "आयु",
            gender: "लिंग",
            email: "ईमेल पता",
            phone: "फोन नंबर",
            address: "पता",
            state: "राज्य",
            city: "शहर",
            zip: "ज़िप/पिन कोड",
            experience: "अनुभव के वर्ष",
            speciality: "चिकित्सा विशेषता",
            degree: "मेडिकल डिग्री",
            fees: "परामर्श शुल्क (₹)",
            workingDays: "कार्य दिवस",
            workingTime: "कार्य समय",
            hospitalAddress: "क्लिनिक/अस्पताल का पता",
            about: "अपने बारे में (पेशेवर सारांश)",
            dob: "जन्म तिथि",
            disease: "लक्षण / बीमारी का इतिहास",
            prefDate: "परामर्श के लिए पसंदीदा तिथि",
            prefDoctor: "डॉक्टर की पसंद (वैकल्पिक)",
            relation: "मरीज से संबंध",
            aadhar: "आधार कार्ड संख्या",
            reports: "पिछली मेडिकल रिपोर्ट (यूआरएल/संदर्भ)",
            prevDoctors: "पहले दिखाए गए डॉक्टर"
        }
    }[language];

    return (
        <div className="pt-24 bg-white dark:bg-slate-950 min-h-screen transition-all duration-700 pb-20 overflow-x-hidden relative">
            <div className="container mx-auto px-4 relative z-10">
                {submitted ? (
                    <div className="max-w-2xl mx-auto py-32 text-center animate-in zoom-in duration-500">
                        <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/20 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-8">
                            <CheckCircle2 size={64} />
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-4">{t.successTitle}</h1>
                        <p className="text-xl text-slate-500 font-medium mb-12">{t.successSub}</p>
                        <button
                            onClick={() => window.location.href = '/'}
                            className="px-12 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-all"
                        >
                            {t.homeBtn}
                        </button>
                    </div>
                ) : (
                    <div className="max-w-[1400px] mx-auto py-12">
                        {step === 1 ? (
                            <div className="space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                <div className="text-center space-y-4">
                                    <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">{t.title}</h1>
                                    <p className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto">{t.subtitle}</p>
                                </div>

                                <div className="grid md:grid-cols-3 gap-10">
                                    {/* Doctor Card */}
                                    <div
                                        onClick={() => { setRole('doctor'); setStep(2); }}
                                        className="group relative bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-slate-100 dark:border-white/5 p-12 text-center transition-all duration-500 cursor-pointer hover:border-blue-500 hover:-translate-y-4 shadow-xl hover:shadow-2xl"
                                    >
                                        <div className="text-8xl mb-8 group-hover:scale-110 transition-transform duration-500">👨‍⚕️</div>
                                        <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-6">{t.doctorRole}</h3>
                                        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed text-lg mb-8">{t.doctorDesc}</p>
                                        <div className="flex items-center justify-center gap-3 text-blue-600 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-5 transition-all">
                                            {isEnglish ? "Register Now" : "अभी पंजीकरण करें"} <ChevronRight size={18} />
                                        </div>
                                    </div>

                                    {/* User Card */}
                                    <div
                                        onClick={() => { setRole('user'); setStep(2); }}
                                        className="group relative bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-slate-100 dark:border-white/5 p-12 text-center transition-all duration-500 cursor-pointer hover:border-indigo-500 hover:-translate-y-4 shadow-xl hover:shadow-2xl"
                                    >
                                        <div className="text-8xl mb-8 group-hover:scale-110 transition-transform duration-500">👤</div>
                                        <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-6">{t.userRole}</h3>
                                        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed text-lg mb-8">{t.userDesc}</p>
                                        <div className="flex items-center justify-center gap-3 text-indigo-600 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-5 transition-all">
                                            {isEnglish ? "Register Now" : "अभी पंजीकरण करें"} <ChevronRight size={18} />
                                        </div>
                                    </div>

                                    {/* Patient Card */}
                                    <div
                                        onClick={() => { setRole('patient'); setStep(2); }}
                                        className="group relative bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-slate-100 dark:border-white/5 p-12 text-center transition-all duration-500 cursor-pointer hover:border-rose-500 hover:-translate-y-4 shadow-xl hover:shadow-2xl"
                                    >
                                        <div className="text-8xl mb-8 group-hover:scale-110 transition-transform duration-500">🏥</div>
                                        <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-6">{t.patientRole}</h3>
                                        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed text-lg mb-8">{t.patientDesc}</p>
                                        <div className="flex items-center justify-center gap-3 text-rose-600 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-5 transition-all">
                                            {isEnglish ? "Register Now" : "अभी पंजीकरण करें"} <ChevronRight size={18} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="max-w-[1400px] mx-auto animate-in fade-in slide-in-from-right-8 duration-700">
                                <button
                                    onClick={() => setStep(1)}
                                    className="flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] text-slate-400 hover:text-blue-600 transition-colors mb-12"
                                >
                                    <ArrowLeft size={16} /> {t.backBtn}
                                </button>

                                <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] p-10 md:p-16 border-2 border-slate-50 dark:border-white/5 shadow-2xl relative overflow-hidden">
                                    <div className="relative z-10 mb-16">
                                        <div className="flex items-center gap-6 mb-8">
                                            <div className="text-5xl">
                                                {role === 'doctor' ? '👨‍⚕️' : role === 'user' ? '👤' : '🏥'}
                                            </div>
                                            <h2 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                                                {role === 'doctor' ? t.doctorRole :
                                                    role === 'user' ? t.userRole : t.patientRole} Registration
                                            </h2>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div className={`h-full ${role === 'doctor' ? 'bg-blue-600' :
                                                role === 'user' ? 'bg-indigo-600' : 'bg-rose-600'
                                                } transition-all duration-1000`} style={{ width: '100%' }}></div>
                                        </div>
                                    </div>

                                    <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                                        {role === 'doctor' && <DoctorForm t={t} />}
                                        {role === 'user' && <UserForm t={t} />}
                                        {role === 'patient' && <PatientForm t={t} />}

                                        <div className="mt-16 flex flex-col md:flex-row gap-8 items-center border-t border-slate-100 dark:border-white/5 pt-12">
                                            <div className="flex-1 flex items-start gap-4 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-white/5">
                                                <ShieldCheck size={28} className="text-emerald-500 shrink-0" />
                                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-loose">
                                                    {isEnglish
                                                        ? "By registering, you agree to our terms of service and healthcare privacy policies."
                                                        : "पंजीकरण करके, आप हमारी सेवा की शर्तों और स्वास्थ्य देखभाल गोपनीयता नीतियों से सहमत होते हैं।"}
                                                </p>
                                            </div>
                                            <button
                                                type="submit"
                                                className={`w-full md:w-auto px-16 py-7 ${role === 'doctor' ? 'bg-blue-600 hover:bg-black' :
                                                    role === 'user' ? 'bg-indigo-600 hover:bg-black' : 'bg-rose-600 hover:bg-black'
                                                    } text-white rounded-[2rem] font-black uppercase tracking-widest text-sm shadow-2xl transition-all flex items-center justify-center gap-4 group`}
                                            >
                                                {t.submitBtn}
                                                <ArrowLeft size={20} className="rotate-180 group-hover:translate-x-2 transition-transform" />
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Register;
