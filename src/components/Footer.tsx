import Logo from "./Logo";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-8 sm:py-12 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo />
          
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            <a href="#about" className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors">
              {t("about")}
            </a>
            <a href="#experience" className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors">
              {t("experience")}
            </a>
            <a href="#portfolio" className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors">
              {t("portfolio")}
            </a>
            <a href="#contact" className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors">
              {t("contact")}
            </a>
          </div>
        </div>
        
        <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-border/30 text-center">
          <p className="text-muted-foreground text-xs sm:text-sm">
            © {new Date().getFullYear()} Mohamed Atef. {t("allRightsReserved")}
          </p>
          <p className="text-muted-foreground/60 text-xs mt-2">
            {t("footerTagline")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
