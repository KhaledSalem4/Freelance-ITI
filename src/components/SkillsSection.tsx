import { 
  TrendingUp, 
  Users, 
  Target, 
  Presentation, 
  MessageSquare, 
  FileSpreadsheet 
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const SkillsSection = () => {
  const { t } = useLanguage();

  const skills = [
    { name: t("realEstateSales"), icon: TrendingUp, level: 95 },
    { name: t("clientRelationship"), icon: Users, level: 90 },
    { name: t("leadGeneration"), icon: Target, level: 88 },
    { name: t("propertyPresentations"), icon: Presentation, level: 92 },
    { name: t("negotiation"), icon: MessageSquare, level: 85 },
    { name: t("microsoftOffice"), icon: FileSpreadsheet, level: 80 },
  ];

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            {t("professionalSkills")} <span className="text-gradient">{t("skills")}</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-gold-light mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group p-4 sm:p-6 rounded-2xl bg-gradient-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-gold"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary/20 to-gold-light/10 flex items-center justify-center group-hover:from-primary group-hover:to-gold-light transition-all duration-300">
                  <skill.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-sm sm:text-lg font-semibold text-foreground flex-1">
                  {skill.name}
                </h3>
              </div>

              {/* Progress Bar */}
              <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-gold-light rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
                <div className="absolute inset-0 animate-shimmer" />
              </div>
              <div className="mt-2 text-right text-xs sm:text-sm text-muted-foreground">
                {skill.level}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
