export const doctorsData = [
    {
        id: 1,
        name: { EN: "Dr. Sarah Johnson", HI: "डॉ. सारा जॉनसन" },
        specialty: { EN: "Cardiology", HI: "कार्डियोलॉजी" },
        experience: 15,
        rating: 4.9,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        status: "Online",
        education: { EN: "MD, FACC", HI: "एमडी, एफएसीसी" }
    },
    {
        id: 2,
        name: { EN: "Dr. Michael Chen", HI: "डॉ. माइकल चेन" },
        specialty: { EN: "Neurology", HI: "न्यूरोलॉजी" },
        experience: 12,
        rating: 4.8,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
        status: "In Surgery",
        education: { EN: "MD, PhD", HI: "एमडी, पीएचडी" }
    },
    {
        id: 3,
        name: { EN: "Dr. Priya Patel", HI: "डॉ. प्रिया पटेल" },
        specialty: { EN: "Pediatrics", HI: "पीडियाट्रिक्स" },
        experience: 10,
        rating: 5.0,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
        status: "Online",
        education: { EN: "MD, DCH", HI: "एमडी, डीसीएच" }
    },
    {
        id: 4,
        name: { EN: "Dr. James Wilson", HI: "डॉ. जेम्स विल्सन" },
        specialty: { EN: "Orthopedics", HI: "ऑर्थोपेडिक्स" },
        experience: 18,
        rating: 4.7,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
        status: "Offline",
        education: { EN: "MS, MCh", HI: "एमएस, एमसीएच" }
    },
    {
        id: 5,
        name: { EN: "Dr. Elena Rodriguez", HI: "डॉ. एलेना रोड्रिगेज" },
        specialty: { EN: "Dermatology", HI: "डर्मेटोलॉजी" },
        experience: 8,
        rating: 4.9,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
        status: "Online",
        education: { EN: "MD, DNB", HI: "एमडी, डीएनबी" }
    },
    {
        id: 6,
        name: { EN: "Dr. Robert Smith", HI: "डॉ. रॉबर्ट स्मिथ" },
        specialty: { EN: "Oncology", HI: "ऑन्कोलॉजी" },
        experience: 20,
        rating: 4.8,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
        status: "Consulting",
        education: { EN: "MD, DM", HI: "एमडी, डीएम" }
    },
    {
        id: 7,
        name: { EN: "Dr. Ananya Iyer", HI: "डॉ. अनन्या अय्यर" },
        specialty: { EN: "Gynecology", HI: "स्त्री रोग विशेषज्ञ" },
        experience: 14,
        rating: 4.9,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya",
        status: "Online",
        education: { EN: "MS, DGO", HI: "एमएस, डीजीओ" }
    },
    {
        id: 8,
        name: { EN: "Dr. David Kim", HI: "डॉ. डेविड किम" },
        specialty: { EN: "Ophthalmology", HI: "नेत्र विज्ञान" },
        experience: 11,
        rating: 4.7,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        status: "Online",
        education: { EN: "MD, FRCS", HI: "एमडी, एफआरसीएस" }
    },
    {
        id: 9,
        name: { EN: "Dr. Sanjay Gupta", HI: "डॉ. संजय गुप्ता" },
        specialty: { EN: "Cardiology", HI: "कार्डियोलॉजी" },
        experience: 22,
        rating: 4.9,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sanjay",
        status: "Online",
        education: { EN: "MD, DM", HI: "एमडी, डीएम" }
    },
    {
        id: 10,
        name: { EN: "Dr. Lisa Wang", HI: "डॉ. लिसा वैंग" },
        specialty: { EN: "Psychiatry", HI: "मनोचिकित्सा" },
        experience: 9,
        rating: 4.8,
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
        status: "Online",
        education: { EN: "MD, DPM", HI: "एमडी, डीपीएम" }
    }
];

// Dynamically generate the remaining 90 doctors to fulfill the 100-doctor request
const specialties = [
    { en: "Cardiology", hi: "कार्डियोलॉजी" },
    { en: "Neurology", hi: "न्यूरोलॉजी" },
    { en: "Orthopedics", hi: "ऑर्थोपेडिक्स" },
    { en: "Pediatrics", hi: "पीडियाट्रिक्स" },
    { en: "Dermatology", hi: "डर्मेटोलॉजी" },
    { en: "Oncology", hi: "ऑन्कोलॉजी" },
    { en: "Gynecology", hi: "स्त्री रोग विशेषज्ञ" },
    { en: "Ophthalmology", hi: "नेत्र विज्ञान" },
    { en: "Psychiatry", hi: "मनोचिकित्सा" },
    { en: "Gastroenterology", hi: "गैस्ट्रोएंटरोलॉजी" },
    { en: "Endocrinology", hi: "एंडोक्रिनोलॉजी" },
    { en: "Pulmonology", hi: "पल्मोनोलॉजी" },
    { en: "Nephrology", hi: "नेफ्रोलॉजी" },
    { en: "Urology", hi: "यूरोलॉजी" },
    { en: "ENT", hi: "ईएनटी" },
    { en: "Dental", hi: "डेंटल" }
];

const firstNames = [
    { en: "Amit", hi: "अमित" }, { en: "Deepak", hi: "दीपक" }, { en: "Rohan", hi: "रोहन" },
    { en: "Karan", hi: "करण" }, { en: "Sameer", hi: "समीर" }, { en: "Aditya", hi: "आदित्य" },
    { en: "Manish", hi: "मनीष" }, { en: "Siddharth", hi: "सिद्धार्थ" }, { en: "Vikram", hi: "विक्रम" },
    { en: "Rajesh", hi: "राजेश" }, { en: "Pooja", hi: "पूजा" }, { en: "Sneha", hi: "स्नेहा" },
    { en: "Kavita", hi: "कविता" }, { en: "Meera", hi: "मीरा" }, { en: "Shalini", hi: "शालिनी" },
    { en: "Ritu", hi: "रितु" }, { en: "Preeti", hi: "प्रीति" }, { en: "Nidhi", hi: "निधि" },
    { en: "Arjun", hi: "अर्जुन" }, { en: "Varun", hi: "वरुण" }
];

const lastNames = [
    { en: "Sharma", hi: "शर्मा" }, { en: "Verma", hi: "वर्मा" }, { en: "Singh", hi: "सिंह" },
    { en: "Yadav", hi: "यादव" }, { en: "Pandey", hi: "पांडे" }, { en: "Mishra", hi: "मिश्रा" },
    { en: "Joshi", hi: "जोशी" }, { en: "Chauhan", hi: "चौहान" }, { en: "Thakur", hi: "ठाकुर" },
    { en: "Dubey", hi: "दुबे" }, { en: "Bose", hi: "बोस" }, { en: "Chatterjee", hi: "चटर्जी" }
];

const statuses = ["Online", "Offline", "In Surgery", "Consulting", "On Break"];

for (let i = 11; i <= 100; i++) {
    const specialty = specialties[Math.floor(Math.random() * specialties.length)];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const experience = Math.floor(Math.random() * 25) + 5;
    const rating = (Math.random() * 0.5 + 4.5).toFixed(1);
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    doctorsData.push({
        id: i,
        name: {
            EN: `Dr. ${firstName.en} ${lastName.en}`,
            HI: `डॉ. ${firstName.hi} ${lastName.hi}`
        },
        specialty: { EN: specialty.en, HI: specialty.hi },
        experience,
        rating: parseFloat(rating),
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName.en}${i}`,
        status,
        education: { EN: "MD, Specialist", HI: "एमडी, विशेषज्ञ" }
    });
}
