import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Globe, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const navLinks = [
    { href: "#about", label: t("about") },
    { href: "#experience", label: t("experience") },
    { href: "#portfolio", label: t("portfolio") },
    { href: "#contact", label: t("contact") },
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
    setIsMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "glass py-3 shadow-lg border-b border-border/50" 
          : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="transform hover:scale-105 transition-transform duration-300">
            <Logo />
          </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          <div className="flex items-center gap-1 px-3 py-2 rounded-full bg-secondary/50 backdrop-blur-sm border border-border/30">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-gold-light hover:text-gold-dark transition-all duration-300 font-medium text-sm lg:text-base rounded-full hover:bg-primary/10 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-gold-light group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-2 ml-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 rounded-full glass hover:bg-primary/10 transition-all duration-300 group border border-border/30"
              title={language === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            >
              <Globe className="w-4 h-4 text-gold-light group-hover:rotate-12 transition-transform" />
              <span className="text-sm font-medium text-gold-light group-hover:text-gold-dark">{language === "ar" ? "EN" : "AR"}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2.5 rounded-full glass hover:bg-primary/10 transition-all duration-300 group border border-border/30"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-gold-light group-hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-5 h-5 text-gold-light group-hover:-rotate-12 transition-transform" />
              )}
            </button>

            <button
              onClick={scrollToContact}
              className="group relative px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-gold-light text-primary-foreground font-medium text-sm lg:text-base overflow-hidden shadow-lg hover:shadow-gold transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t("letsTalk")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          {/* Language Toggle - Mobile */}
          <button
            onClick={toggleLanguage}
            className="p-2.5 rounded-full glass border border-border/30 hover:bg-primary/10 transition-all"
          >
            <Globe className="w-5 h-5 text-gold-light" />
          </button>

          {/* Theme Toggle - Mobile */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2.5 rounded-full glass border border-border/30 hover:bg-primary/10 transition-all"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-gold-light" />
            ) : (
              <Moon className="w-5 h-5 text-gold-light" />
            )}
          </button>

          {/* Menu Button */}
          <button
            className="text-foreground p-2.5 rounded-full glass border border-border/30 hover:bg-primary/10 transition-all"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileOpen && (
        <div className="md:hidden glass mt-4 mx-4 sm:mx-6 rounded-2xl p-6 animate-scale-in border border-border/50 shadow-xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-gold-light hover:text-gold-dark transition-all duration-300 font-medium text-lg px-4 py-3 rounded-xl hover:bg-primary/10 group"
                onClick={() => setIsMobileOpen(false)}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0 h-0.5 bg-gradient-to-r from-primary to-gold-light group-hover:w-2 transition-all duration-300 rounded-full" />
              </a>
            ))}

            <button
              onClick={scrollToContact}
              className="group relative mt-4 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-gold-light text-primary-foreground font-medium text-lg overflow-hidden shadow-lg hover:shadow-gold transition-all duration-300"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {t("letsTalk")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-light to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
