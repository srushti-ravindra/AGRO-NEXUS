import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { Users, Phone, Mail, Award, Filter, Globe } from 'lucide-react';

const TRANSLATIONS = {
  en: {
    title: "Krishi Professionals",
    subtitle: "Connect with verified agricultural experts",
    filterLabel: "Filter by Specialization:",
    all: "All Experts",
    selectLanguage: "Select Language",
    call: "Call",
    email: "Email",
    specializations: {
      policy: "Government Policies",
      soil: "Soil Science",
      irrigation: "Irrigation Management",
      pest: "Pest Control",
      drone: "Drone Technology",
      finance: "Agricultural Finance",
      organic: "Organic Farming"
    }
  },
  hi: {
    title: "कृषि पेशेवर",
    subtitle: "सत्यापित कृषि विशेषज्ञों से जुड़ें",
    filterLabel: "विशेषज्ञता द्वारा फ़िल्टर करें:",
    all: "सभी विशेषज्ञ",
    selectLanguage: "भाषा चुनें",
    call: "कॉल करें",
    email: "ईमेल",
    specializations: {
      policy: "सरकारी नीतियां",
      soil: "मृदा विज्ञान",
      irrigation: "सिंचाई प्रबंधन",
      pest: "कीट नियंत्रण",
      drone: "ड्रोन प्रौद्योगिकी",
      finance: "कृषि वित्त",
      organic: "जैविक खेती"
    }
  },
  kn: {
    title: "ಕೃಷಿ ವೃತ್ತಿಪರರು",
    subtitle: "ಪರಿಶೀಲಿತ ಕೃಷಿ ತಜ್ಞರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ",
    filterLabel: "ವಿಶೇಷತೆಯಿಂದ ಫಿಲ್ಟರ್ ಮಾಡಿ:",
    all: "ಎಲ್ಲಾ ತಜ್ಞರು",
    selectLanguage: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    call: "ಕರೆ ಮಾಡಿ",
    email: "ಇಮೇಲ್",
    specializations: {
      policy: "ಸರ್ಕಾರಿ ನೀತಿಗಳು",
      soil: "ಮಣ್ಣು ವಿಜ್ಞಾನ",
      irrigation: "ನೀರಾವರಿ ನಿರ್ವಹಣೆ",
      pest: "ಕೀಟ ನಿಯಂತ್ರಣ",
      drone: "ಡ್ರೋನ್ ತಂತ್ರಜ್ಞಾನ",
      finance: "ಕೃಷಿ ಹಣಕಾಸು",
      organic: "ಸಾವಯವ ಕೃಷಿ"
    }
  }
};

const PROFESSIONALS_DATA = {
  en: [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      title: "Agricultural Scientist",
      expertise: ["Soil Testing", "Crop Rotation", "Organic Farming"],
      phone: "+91-9876543210",
      email: "rajesh.kumar@krishi.gov.in",
      experience: "15 years",
      specialization: "soil",
      image: "👨‍🔬"
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      title: "Government Policy Advisor",
      expertise: ["PM-KISAN", "Crop Insurance", "Subsidy Schemes"],
      phone: "+91-9876543211",
      email: "priya.sharma@agriculture.gov.in",
      experience: "12 years",
      specialization: "policy",
      image: "👩‍💼"
    },
    {
      id: 3,
      name: "Eng. Arjun Reddy",
      title: "Irrigation Specialist",
      expertise: ["Drip Irrigation", "Water Management", "Smart Farming"],
      phone: "+91-9876543212",
      email: "arjun.reddy@irrigation.gov.in",
      experience: "10 years",
      specialization: "irrigation",
      image: "👨‍🌾"
    },
    {
      id: 4,
      name: "Dr. Meena Patel",
      title: "Pest Management Expert",
      expertise: ["Integrated Pest Management", "Bio-pesticides", "Disease Control"],
      phone: "+91-9876543213",
      email: "meena.patel@pestcontrol.gov.in",
      experience: "14 years",
      specialization: "pest",
      image: "👩‍🔬"
    },
    {
      id: 5,
      name: "Tech. Vikram Singh",
      title: "Drone Technology Expert",
      expertise: ["Aerial Surveying", "Precision Agriculture", "NDVI Analysis"],
      phone: "+91-9876543214",
      email: "vikram.singh@agritech.gov.in",
      experience: "8 years",
      specialization: "drone",
      image: "👨‍💻"
    },
    {
      id: 6,
      name: "CA Sunita Desai",
      title: "Agricultural Finance Consultant",
      expertise: ["Crop Loans", "Insurance Claims", "Financial Planning"],
      phone: "+91-9876543215",
      email: "sunita.desai@agrifinance.gov.in",
      experience: "11 years",
      specialization: "finance",
      image: "👩‍💼"
    }
  ],
  hi: [
    {
      id: 1,
      name: "डॉ. राजेश कुमार",
      title: "कृषि वैज्ञानिक",
      expertise: ["मिट्टी परीक्षण", "फसल चक्र", "जैविक खेती"],
      phone: "+91-9876543210",
      email: "rajesh.kumar@krishi.gov.in",
      experience: "15 वर्ष",
      specialization: "soil",
      image: "👨‍🔬"
    },
    {
      id: 2,
      name: "डॉ. प्रिया शर्मा",
      title: "सरकारी नीति सलाहकार",
      expertise: ["पीएम-किसान", "फसल बीमा", "सब्सिडी योजनाएं"],
      phone: "+91-9876543211",
      email: "priya.sharma@agriculture.gov.in",
      experience: "12 वर्ष",
      specialization: "policy",
      image: "👩‍💼"
    },
    {
      id: 3,
      name: "इंजी. अर्जुन रेड्डी",
      title: "सिंचाई विशेषज्ञ",
      expertise: ["ड्रिप सिंचाई", "जल प्रबंधन", "स्मार्ट खेती"],
      phone: "+91-9876543212",
      email: "arjun.reddy@irrigation.gov.in",
      experience: "10 वर्ष",
      specialization: "irrigation",
      image: "👨‍🌾"
    },
    {
      id: 4,
      name: "डॉ. मीना पटेल",
      title: "कीट प्रबंधन विशेषज्ञ",
      expertise: ["एकीकृत कीट प्रबंधन", "जैव-कीटनाशक", "रोग नियंत्रण"],
      phone: "+91-9876543213",
      email: "meena.patel@pestcontrol.gov.in",
      experience: "14 वर्ष",
      specialization: "pest",
      image: "👩‍🔬"
    },
    {
      id: 5,
      name: "टेक. विक्रम सिंह",
      title: "ड्रोन प्रौद्योगिकी विशेषज्ञ",
      expertise: ["हवाई सर्वेक्षण", "सटीक कृषि", "एनडीवीआई विश्लेषण"],
      phone: "+91-9876543214",
      email: "vikram.singh@agritech.gov.in",
      experience: "8 वर्ष",
      specialization: "drone",
      image: "👨‍💻"
    },
    {
      id: 6,
      name: "सीए सुनीता देसाई",
      title: "कृषि वित्त सलाहकार",
      expertise: ["फसल ऋण", "बीमा दावे", "वित्तीय योजना"],
      phone: "+91-9876543215",
      email: "sunita.desai@agrifinance.gov.in",
      experience: "11 वर्ष",
      specialization: "finance",
      image: "👩‍💼"
    }
  ],
  kn: [
    {
      id: 1,
      name: "ಡಾ. ರಾಜೇಶ್ ಕುಮಾರ್",
      title: "ಕೃಷಿ ವಿಜ್ಞಾನಿ",
      expertise: ["ಮಣ್ಣು ಪರೀಕ್ಷೆ", "ಬೆಳೆ ಸರದಿ", "ಸಾವಯವ ಕೃಷಿ"],
      phone: "+91-9876543210",
      email: "rajesh.kumar@krishi.gov.in",
      experience: "15 ವರ್ಷಗಳು",
      specialization: "soil",
      image: "👨‍🔬"
    },
    {
      id: 2,
      name: "ಡಾ. ಪ್ರಿಯಾ ಶರ್ಮಾ",
      title: "ಸರ್ಕಾರಿ ನೀತಿ ಸಲಹೆಗಾರ",
      expertise: ["ಪಿಎಂ-ಕಿಸಾನ್", "ಬೆಳೆ ವಿಮೆ", "ಸಬ್ಸಿಡಿ ಯೋಜನೆಗಳು"],
      phone: "+91-9876543211",
      email: "priya.sharma@agriculture.gov.in",
      experience: "12 ವರ್ಷಗಳು",
      specialization: "policy",
      image: "👩‍💼"
    },
    {
      id: 3,
      name: "ಇಂಜಿ. ಅರ್ಜುನ್ ರೆಡ್ಡಿ",
      title: "ನೀರಾವರಿ ತಜ್ಞ",
      expertise: ["ಡ್ರಿಪ್ ನೀರಾವರಿ", "ನೀರು ನಿರ್ವಹಣೆ", "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ"],
      phone: "+91-9876543212",
      email: "arjun.reddy@irrigation.gov.in",
      experience: "10 ವರ್ಷಗಳು",
      specialization: "irrigation",
      image: "👨‍🌾"
    },
    {
      id: 4,
      name: "ಡಾ. ಮೀನಾ ಪಟೇಲ್",
      title: "ಕೀಟ ನಿರ್ವಹಣೆ ತಜ್ಞ",
      expertise: ["ಸಂಯೋಜಿತ ಕೀಟ ನಿರ್ವಹಣೆ", "ಜೈವಿಕ-ಕೀಟನಾಶಕಗಳು", "ರೋಗ ನಿಯಂತ್ರಣ"],
      phone: "+91-9876543213",
      email: "meena.patel@pestcontrol.gov.in",
      experience: "14 ವರ್ಷಗಳು",
      specialization: "pest",
      image: "👩‍🔬"
    },
    {
      id: 5,
      name: "ಟೆಕ್. ವಿಕ್ರಮ್ ಸಿಂಗ್",
      title: "ಡ್ರೋನ್ ತಂತ್ರಜ್ಞಾನ ತಜ್ಞ",
      expertise: ["ವೈಮಾನಿಕ ಸಮೀಕ್ಷೆ", "ನಿಖರ ಕೃಷಿ", "ಎನ್‌ಡಿವಿಐ ವಿಶ್ಲೇಷಣೆ"],
      phone: "+91-9876543214",
      email: "vikram.singh@agritech.gov.in",
      experience: "8 ವರ್ಷಗಳು",
      specialization: "drone",
      image: "👨‍💻"
    },
    {
      id: 6,
      name: "ಸಿಎ ಸುನೀತಾ ದೇಸಾಯಿ",
      title: "ಕೃಷಿ ಹಣಕಾಸು ಸಲಹೆಗಾರ",
      expertise: ["ಬೆಳೆ ಸಾಲಗಳು", "ವಿಮಾ ಹಕ್ಕುಗಳು", "ಹಣಕಾಸು ಯೋಜನೆ"],
      phone: "+91-9876543215",
      email: "sunita.desai@agrifinance.gov.in",
      experience: "11 ವರ್ಷಗಳು",
      specialization: "finance",
      image: "👩‍💼"
    }
  ]
};

const SPECIALIZATIONS = ['all', 'policy', 'soil', 'irrigation', 'pest', 'drone', 'finance'];

const KrishiProfessionals = () => {
  const [language, setLanguage] = useState('en');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const t = TRANSLATIONS[language];
  const professionals = PROFESSIONALS_DATA[language];

  const filteredProfessionals = selectedFilter === 'all'
    ? professionals
    : professionals.filter(prof => prof.specialization === selectedFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Users className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              {t.title}
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-300 text-lg">{t.subtitle}</p>
        </motion.div>

        {/* Language Selector */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <Globe className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <div className="flex gap-2 bg-white dark:bg-slate-800 rounded-full p-1 shadow-md">
            {['en', 'hi', 'kn'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  language === lang
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {lang === 'en' ? 'English' : lang === 'hi' ? 'हिंदी' : 'ಕನ್ನಡ'}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            <span className="text-slate-700 dark:text-slate-300 font-medium">{t.filterLabel}</span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {SPECIALIZATIONS.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedFilter(spec)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  selectedFilter === spec
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {spec === 'all' ? t.all : t.specializations[spec]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Professionals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfessionals.map((professional, index) => (
            <motion.div
              key={professional.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Card Header */}
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 text-white">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{professional.image}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{professional.name}</h3>
                    <p className="text-emerald-100 text-sm">{professional.title}</p>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-slate-600 dark:text-slate-400 text-sm">{professional.experience}</span>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'en' ? 'Expertise:' : language === 'hi' ? 'विशेषज्ञता:' : 'ಪರಿಣತಿ:'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {professional.expertise.map((exp, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded-full text-xs"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Buttons */}
                <div className="flex gap-3 mt-6">
                  <a
                    href={`tel:${professional.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-all shadow-md hover:shadow-lg"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="text-sm font-medium">{t.call}</span>
                  </a>
                  <a
                    href={`mailto:${professional.email}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span className="text-sm font-medium">{t.email}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProfessionals.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              {language === 'en' 
                ? 'No professionals found in this category.' 
                : language === 'hi'
                ? 'इस श्रेणी में कोई पेशेवर नहीं मिला।'
                : 'ಈ ವರ್ಗದಲ್ಲಿ ಯಾವುದೇ ವೃತ್ತಿಪರರು ಕಂಡುಬಂದಿಲ್ಲ.'}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default KrishiProfessionals;
