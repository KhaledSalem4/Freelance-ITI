import { ArrowDown, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "./ui/button";
import profilePhoto from "@/assets/profile-photo.jpg";
import dubaiSkyline from "@/assets/dubai-skyline.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={dubaiSkyline}
          alt="Dubai Skyline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-1/4 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 left-1/4 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-gold-light/5 blur-2xl" />

      {/* 3D Floating Shapes */}
      <div className="absolute top-1/4 right-10 perspective-1000 hidden lg:block">
        <div className="w-20 h-20 border-2 border-primary/30 rounded-lg animate-float preserve-3d" 
             style={{ transform: "rotateX(45deg) rotateY(45deg)" }} />
      </div>
      <div className="absolute bottom-1/3 right-1/4 perspective-1000 hidden lg:block">
        <div className="w-16 h-16 bg-primary/10 rounded-lg animate-float-slow preserve-3d delay-300"
             style={{ transform: "rotateX(-30deg) rotateY(20deg)" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 sm:space-y-8 animate-fade-up text-center lg:text-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-gold rounded-full">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary">{t("location")}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight">
              <span className="text-foreground">Mohamed</span>
              <br />
              <span className="text-gradient">Atef</span>
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl font-heading text-muted-foreground">
              {t("realEstateAgent")}
            </p>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mx-auto lg:mx-0">
              {t("heroDescription")}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button variant="gold" size="xl" className="w-full sm:w-auto">
                <Phone className="w-5 h-5" />
                +971 58 587 8871
              </Button>
              <Button variant="gold-outline" size="xl" className="w-full sm:w-auto">
                <Mail className="w-5 h-5" />
                {t("letsTalk")}
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-heading font-bold text-primary">3+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{t("companies")}</div>
              </div>
              <div className="w-px h-10 sm:h-12 bg-border" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-heading font-bold text-primary">{t("dubai")}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{t("based")}</div>
              </div>
              <div className="w-px h-10 sm:h-12 bg-border" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-heading font-bold text-primary">{t("offPlan")}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">{t("specialist")}</div>
              </div>
            </div>
          </div>

          {/* Profile Image with 3D Effect */}
          <div className="relative flex justify-center lg:justify-end animate-fade-up delay-300 order-first lg:order-last">
            <div className="relative perspective-1000">
              {/* Background Glow */}
              <div className="absolute -inset-6 sm:-inset-8 bg-gradient-to-br from-primary/30 to-gold-light/20 rounded-3xl blur-2xl animate-pulse-glow" />
              
              {/* Main Image Container */}
              <div className="relative w-64 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[500px] rounded-3xl overflow-hidden border-2 border-primary/30 shadow-card preserve-3d hover:rotate-y-3 transition-transform duration-700">
                <img
                  src={profilePhoto}
                  alt="Mohamed Atef"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                
                {/* Floating Info Card */}
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 glass rounded-2xl p-3 sm:p-4">
                  <div className="text-base sm:text-lg font-heading font-semibold text-foreground">Mohamed Atef</div>
                  <div className="text-xs sm:text-sm text-primary">{t("dubaiRealEstateExpert")}</div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-primary to-gold-light rounded-2xl flex items-center justify-center shadow-gold animate-float">
                <div className="text-center text-primary-foreground">
                  <div className="text-xs font-bold">Real Estate</div>
                  <div className="text-xs">Agent</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs sm:text-sm text-muted-foreground">{t("scrollDown")}</span>
          <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
