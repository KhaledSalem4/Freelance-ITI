import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isArabic: boolean;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navbar
    about: "About",
    experience: "Experience",
    portfolio: "Portfolio",
    contact: "Contact",
    letsTalk: "Let's Talk",
    
    // Hero
    location: "Dubai, UAE",
    realEstateAgent: "Real Estate Agent",
    heroDescription: "Professional Real Estate Agent specializing in off-plan properties in Dubai. Expert in client relationship management, property presentations, and guiding investors through the complete sales cycle.",
    companies: "Companies",
    based: "Based",
    specialist: "Specialist",
    dubai: "Dubai",
    offPlan: "Off-Plan",
    scrollDown: "Scroll Down",
    dubaiRealEstateExpert: "Dubai Real Estate Expert",
    
    // About
    aboutMe: "About",
    me: "Me",
    aboutDescription: "Professional Real Estate Agent with hands-on experience in off-plan properties in Dubai. Strong background in client relationship management, property presentations, lead generation, and closing support. Skilled in handling investor requirements, coordinating with developers, and managing the sales cycle from initial contact to deal execution.",
    offPlanExpert: "Off-Plan Expert",
    offPlanDesc: "Specializing in Dubai's thriving off-plan property market",
    clientFocused: "Client Focused",
    clientFocusedDesc: "Building lasting relationships with investors worldwide",
    csGraduate: "CS Graduate",
    csGraduateDesc: "Bachelor's in Computer Science from Suez Canal University",
    bilingual: "Bilingual",
    bilingualDesc: "Fluent in Arabic (Native) and English (Intermediate)",
    
    // Experience
    workExperience: "Work",
    experienceTitle: "Experience",
    currentlyWorking: "Currently Working",
    
    // Bradosti
    bradostiHighlight1: "Specialized in land plots, joint ventures, hotels, labor camps, and resale buildings",
    bradostiHighlight2: "Conducted feasibility discussions for plots and investment opportunities",
    
    // Royyat
    royyatHighlight1: "Worked on multiple off-plan projects with various developers",
    royyatHighlight2: "Handled client inquiries and provided tailored property solutions",
    royyatHighlight3: "Coordinated between clients, developers, and internal teams",
    
    // The Roof
    roofHighlight1: "Conducted outbound and inbound sales calls to generate and qualify leads",
    roofHighlight2: "Presented real estate projects to clients during meetings and consultations",
    roofHighlight3: "Managed client relationships and followed up on active leads",
    
    // Skills
    professionalSkills: "Professional",
    skills: "Skills",
    realEstateSales: "Real Estate Sales (Off-Plan)",
    clientRelationship: "Client Relationship Management",
    leadGeneration: "Lead Generation & Follow-Up",
    propertyPresentations: "Property Presentations",
    negotiation: "Negotiation & Objection Handling",
    microsoftOffice: "Microsoft Office",
    
    // Portfolio
    workPortfolio: "Work",
    portfolioTitle: "Portfolio",
    portfolioDesc: "A glimpse into my real estate journey in Dubai's dynamic property market",
    luxuryPropertyTours: "Luxury Property Tours",
    clientConsultation: "Client Consultation",
    guidingClients: "Guiding clients through premium Dubai properties",
    dubaiMarinaProjects: "Dubai Marina Projects",
    offPlanSales: "Off-Plan Sales",
    exclusiveWaterfront: "Exclusive waterfront development opportunities",
    dealClosing: "Deal Closing",
    negotiations: "Negotiations",
    successfullyClosing: "Successfully closing high-value property transactions",
    
    // Contact
    letsConnect: "Let's",
    connect: "Connect",
    contactDesc: "Ready to find your dream property in Dubai? Get in touch and let's make it happen.",
    phone: "Phone",
    email: "Email",
    locationLabel: "Location",
    readyToInvest: "Ready to Invest in Dubai Real Estate?",
    investDesc: "Whether you're looking for off-plan properties, land plots, or investment opportunities, I'm here to guide you every step of the way.",
    callNow: "Call Now",
    sendEmail: "Send Email",
    
    // Footer
    allRightsReserved: "All rights reserved.",
    footerTagline: "Dubai Real Estate Agent | Off-Plan Specialist",
  },
  ar: {
    // Navbar
    about: "عني",
    experience: "الخبرة",
    portfolio: "الأعمال",
    contact: "تواصل",
    letsTalk: "تواصل معي",
    
    // Hero
    location: "دبي، الإمارات",
    realEstateAgent: "وكيل عقاري",
    heroDescription: "وكيل عقاري محترف متخصص في العقارات على المخطط في دبي. خبير في إدارة علاقات العملاء وعروض العقارات وتوجيه المستثمرين خلال دورة المبيعات الكاملة.",
    companies: "شركات",
    based: "مقيم",
    specialist: "متخصص",
    dubai: "دبي",
    offPlan: "على المخطط",
    scrollDown: "انزل للأسفل",
    dubaiRealEstateExpert: "خبير عقارات دبي",
    
    // About
    aboutMe: "عن",
    me: "نفسي",
    aboutDescription: "وكيل عقاري محترف ذو خبرة عملية في العقارات على المخطط في دبي. خلفية قوية في إدارة علاقات العملاء وعروض العقارات وتوليد العملاء المحتملين ودعم الإغلاق. ماهر في التعامل مع متطلبات المستثمرين والتنسيق مع المطورين وإدارة دورة المبيعات من الاتصال الأولي إلى تنفيذ الصفقة.",
    offPlanExpert: "خبير على المخطط",
    offPlanDesc: "متخصص في سوق العقارات على المخطط المزدهر في دبي",
    clientFocused: "تركيز على العميل",
    clientFocusedDesc: "بناء علاقات دائمة مع المستثمرين حول العالم",
    csGraduate: "خريج علوم حاسب",
    csGraduateDesc: "بكالوريوس في علوم الحاسب من جامعة قناة السويس",
    bilingual: "ثنائي اللغة",
    bilingualDesc: "يتقن العربية (لغة أم) والإنجليزية (متوسط)",
    
    // Experience
    workExperience: "الخبرة",
    experienceTitle: "العملية",
    currentlyWorking: "أعمل حالياً",
    
    // Bradosti
    bradostiHighlight1: "متخصص في قطع الأراضي والمشاريع المشتركة والفنادق ومعسكرات العمال ومباني إعادة البيع",
    bradostiHighlight2: "إجراء مناقشات الجدوى للأراضي وفرص الاستثمار",
    
    // Royyat
    royyatHighlight1: "العمل على مشاريع متعددة على المخطط مع مطورين مختلفين",
    royyatHighlight2: "التعامل مع استفسارات العملاء وتقديم حلول عقارية مخصصة",
    royyatHighlight3: "التنسيق بين العملاء والمطورين والفرق الداخلية",
    
    // The Roof
    roofHighlight1: "إجراء مكالمات المبيعات الصادرة والواردة لتوليد وتأهيل العملاء المحتملين",
    roofHighlight2: "تقديم المشاريع العقارية للعملاء خلال الاجتماعات والاستشارات",
    roofHighlight3: "إدارة علاقات العملاء ومتابعة العملاء المحتملين النشطين",
    
    // Skills
    professionalSkills: "المهارات",
    skills: "المهنية",
    realEstateSales: "مبيعات العقارات (على المخطط)",
    clientRelationship: "إدارة علاقات العملاء",
    leadGeneration: "توليد العملاء المحتملين والمتابعة",
    propertyPresentations: "عروض العقارات",
    negotiation: "التفاوض والتعامل مع الاعتراضات",
    microsoftOffice: "مايكروسوفت أوفيس",
    
    // Portfolio
    workPortfolio: "معرض",
    portfolioTitle: "الأعمال",
    portfolioDesc: "لمحة عن رحلتي العقارية في سوق دبي الديناميكي",
    luxuryPropertyTours: "جولات العقارات الفاخرة",
    clientConsultation: "استشارة العملاء",
    guidingClients: "توجيه العملاء عبر عقارات دبي الفاخرة",
    dubaiMarinaProjects: "مشاريع دبي مارينا",
    offPlanSales: "مبيعات على المخطط",
    exclusiveWaterfront: "فرص تطوير الواجهة البحرية الحصرية",
    dealClosing: "إغلاق الصفقات",
    negotiations: "المفاوضات",
    successfullyClosing: "إتمام صفقات عقارية عالية القيمة بنجاح",
    
    // Contact
    letsConnect: "لنتواصل",
    connect: "معاً",
    contactDesc: "هل أنت مستعد لإيجاد عقار أحلامك في دبي؟ تواصل معي ولنحقق ذلك معاً.",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    locationLabel: "الموقع",
    readyToInvest: "هل أنت مستعد للاستثمار في عقارات دبي؟",
    investDesc: "سواء كنت تبحث عن عقارات على المخطط أو قطع أراضي أو فرص استثمارية، أنا هنا لإرشادك في كل خطوة.",
    callNow: "اتصل الآن",
    sendEmail: "أرسل بريد",
    
    // Footer
    allRightsReserved: "جميع الحقوق محفوظة.",
    footerTagline: "وكيل عقاري في دبي | متخصص على المخطط",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isArabic: language === "ar", t }}>
      <div dir={language === "ar" ? "rtl" : "ltr"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
