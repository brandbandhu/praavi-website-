import { Facebook, Instagram, Linkedin, Phone, MapPin } from "lucide-react";
import { companyAddressText, companyInstagram, companyPhones } from "@/lib/siteSchema.mjs";

const TopBar = () => {
  return (
    <div className="bg-secondary border-b border-border">
      <div className="container-max flex items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 py-2 overflow-hidden">
        <p className="hidden sm:block text-xs sm:text-sm text-muted-foreground font-medium truncate">
          Digital Marketing & Web Development in Pune
        </p>
        <div className="flex min-w-0 items-center gap-3 sm:gap-5 ml-auto">
          <div
            className="hidden xl:flex items-center gap-1.5 text-xs text-muted-foreground max-w-[460px] truncate"
            title={companyAddressText}
          >
            <MapPin size={12} className="text-primary flex-shrink-0" />
            <span className="truncate">
              {companyAddressText}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://www.facebook.com/profile.php?id=100090578472783#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Praavi Consultants on Facebook"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Facebook size={14} aria-hidden="true" />
            </a>
            <a
              href={companyInstagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Praavi Consultants on Instagram"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram size={14} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/company/praavi-consultants/home/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Praavi Consultants on LinkedIn"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
            <Phone size={12} className="text-primary" />
            <span>{companyPhones[0]}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
