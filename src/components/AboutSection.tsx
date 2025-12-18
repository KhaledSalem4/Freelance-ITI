import { GraduationCap, Languages, Target, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: Target,
      title: t("offPlanExpert"),
      description: t("offPlanDesc"),
    },
    {
      icon: Users,
      title: t("clientFocused"),
      description: t("clientFocusedDesc"),
    },
    {
      icon: GraduationCap,
      title: t("csGraduate"),
      description: t("csGraduateDesc"),
    },
    {
      icon: Languages,
      title: t("bilingual"),
      description: t("bilingualDesc"),
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-gold-dark/10 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            {t("aboutMe")} <span className="text-gradient">{t("me")}</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-gold-light mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto mb-12 sm:mb-16">
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed text-center">
            {t("aboutDescription")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group perspective-1000"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-card border border-border/50 hover:border-primary/50 transition-all duration-500 preserve-3d hover:-translate-y-2 hover:shadow-gold">
                {/* Icon */}
                <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-gradient-to-br from-primary to-gold-light flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 sm:w-7 h-6 sm:h-7 text-primary-foreground" />
                </div>

                <h3 className="text-lg sm:text-xl font-heading font-semibold text-foreground mb-2 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {item.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
