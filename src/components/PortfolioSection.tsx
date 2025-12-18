import { ExternalLink } from "lucide-react";
import realEstate1 from "@/assets/real-estate-work-1.jpg";
import realEstate2 from "@/assets/real-estate-work-2.jpg";
import realEstate3 from "@/assets/real-estate-work-3.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const PortfolioSection = () => {
  const { t } = useLanguage();

  const portfolioItems = [
    {
      image: realEstate1,
      title: t("luxuryPropertyTours"),
      category: t("clientConsultation"),
      description: t("guidingClients"),
    },
    {
      image: realEstate2,
      title: t("dubaiMarinaProjects"),
      category: t("offPlanSales"),
      description: t("exclusiveWaterfront"),
    },
    {
      image: realEstate3,
      title: t("dealClosing"),
      category: t("negotiations"),
      description: t("successfullyClosing"),
    },
  ];

  return (
    <section id="portfolio" className="py-16 sm:py-24 bg-secondary/30 relative overflow-hidden">
      {/* 3D Floating Elements */}
      <div className="absolute top-20 left-10 perspective-1000 hidden lg:block">
        <div className="w-24 h-24 border border-primary/20 rounded-2xl animate-float-slow preserve-3d"
             style={{ transform: "rotateX(30deg) rotateY(-30deg)" }} />
      </div>
      <div className="absolute bottom-20 right-10 perspective-1000 hidden lg:block">
        <div className="w-20 h-20 bg-primary/5 rounded-xl animate-float preserve-3d delay-500"
             style={{ transform: "rotateX(-20deg) rotateY(20deg)" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4">
            {t("workPortfolio")} <span className="text-gradient">{t("portfolioTitle")}</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-gold-light mx-auto rounded-full mb-4 sm:mb-6" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("portfolioDesc")}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group perspective-1000"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 preserve-3d hover:-translate-y-4 hover:shadow-card hover:border-primary/30">
                {/* Image */}
                <div className="relative h-48 sm:h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 px-2 sm:px-3 py-1 glass-gold rounded-full">
                    <span className="text-xs font-medium text-primary">{item.category}</span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center border border-foreground/20">
                      <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 text-foreground" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 group-hover:text-gradient transition-all">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
