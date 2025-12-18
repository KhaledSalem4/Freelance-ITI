import { Building2, Calendar, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperienceSection = () => {
  const { t, isArabic } = useLanguage();

  const experiences = [
    {
      company: "Bradosti Properties",
      location: isArabic ? "دبي" : "Dubai",
      period: isArabic ? "مايو 2025 - حتى الآن" : "MAY 2025 - Present",
      isCurrent: true,
      highlights: [
        t("bradostiHighlight1"),
        t("bradostiHighlight2"),
      ],
    },
    {
      company: "Royyat Properties",
      location: isArabic ? "دبي" : "Dubai",
      period: isArabic ? "فبراير 2025 - أبريل 2025" : "FEB 2025 - APR 2025",
      isCurrent: false,
      highlights: [
        t("royyatHighlight1"),
        t("royyatHighlight2"),
        t("royyatHighlight3"),
      ],
    },
    {
      company: "The Roof Properties",
      location: isArabic ? "دبي" : "Dubai",
      period: isArabic ? "أغسطس 2024 - نوفمبر 2024" : "AUG 2024 - NOV 2024",
      isCurrent: false,
      highlights: [
        t("roofHighlight1"),
        t("roofHighlight2"),
        t("roofHighlight3"),
      ],
    },
  ];

  return (
    <section id="experience" className="py-16 sm:py-24 bg-secondary/30 relative overflow-hidden">
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            {t("workExperience")} <span className="text-gradient">{t("experienceTitle")}</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-gold-light mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={exp.company}
              className={`relative pb-8 sm:pb-12 last:pb-0 ${isArabic ? "pr-8" : "pl-8"}`}
            >
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className={`absolute ${isArabic ? "right-[15px]" : "left-[15px]"} top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary to-border`} />
              )}

              {/* Timeline Dot */}
              <div className={`absolute ${isArabic ? "right-0" : "left-0"} top-2 w-8 h-8 rounded-full flex items-center justify-center ${
                exp.isCurrent 
                  ? "bg-gradient-to-br from-primary to-gold-light animate-pulse-glow" 
                  : "bg-secondary border-2 border-primary"
              }`}>
                <Building2 className={`w-4 h-4 ${exp.isCurrent ? "text-primary-foreground" : "text-primary"}`} />
              </div>

              {/* Content Card */}
              <div className={isArabic ? "mr-8" : "ml-8"}>
                <div className="group p-4 sm:p-6 rounded-2xl bg-gradient-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground group-hover:text-gradient transition-all">
                        {exp.company}
                      </h3>
                      <p className="text-primary">{exp.location}</p>
                    </div>
                    <div className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 glass-gold rounded-full self-start">
                      <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                      <span className="text-xs sm:text-sm text-primary font-medium">{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2 sm:space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-muted-foreground">
                        <ChevronRight className={`w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5 ${isArabic ? "rotate-180" : ""}`} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.isCurrent && (
                    <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-primary/20 rounded-full">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span className="text-xs sm:text-sm text-primary font-medium">{t("currentlyWorking")}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
