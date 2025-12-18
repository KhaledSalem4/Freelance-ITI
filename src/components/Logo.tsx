import { Building2 } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-gold-light flex items-center justify-center shadow-gold">
          <Building2 className="w-6 h-6 text-primary-foreground" />
        </div>
        <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-primary to-gold-light opacity-30 blur-sm -z-10" />
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-heading font-bold text-foreground tracking-wide">
          MOHAMED
        </span>
        <span className="text-xs font-body text-primary tracking-[0.2em] -mt-1">
          ATEF
        </span>
      </div>
    </div>
  );
};

export default Logo;
