import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";
import SeoHead from "@/components/SeoHead";
import { companyAddressText, companyEmail, companyPhones } from "@/lib/siteSchema.mjs";

const contactInfo = [
  {
    title: "Address",
    icon: MapPin,
    content: [{ label: companyAddressText, href: undefined }],
  },
  {
    title: "Call Us",
    icon: Phone,
    content: companyPhones.map(label => ({ label, href: `tel:${label.replace(/\s/g, "")}` })),
  },
  {
    title: "Email Us",
    icon: Mail,
    content: [{ label: companyEmail, href: `mailto:${companyEmail}` }],
  },
];

const ContactInfoSection = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-10 pb-2">
      <div className="container-max">
        <h2 className="sr-only">Praavi Consultants contact details</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactInfo.map((item) => (
            <div
              key={item.title}
              className="service-card text-center p-7 sm:p-8"
            >
              <div className="mx-auto mb-5 w-16 h-16 rounded-full gradient-bg flex items-center justify-center">
                <item.icon size={28} className="text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">{item.title}</h3>
              <div className="space-y-1.5 text-muted-foreground leading-relaxed">
                {item.content.map(({ label, href }) =>
                  href ? (
                    <a key={label} href={href} className="block break-words text-sm sm:text-base hover:text-primary transition-colors">
                      {label}
                    </a>
                  ) : (
                    <address key={label} className="not-italic text-sm sm:text-base">{label}</address>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactPage = () => {
  return (
    <>
      <SeoHead
        title="Contact Praavi Consultants | Digital Marketing Agency in Loni Kalbhor Pune"
        description="Contact Praavi Consultants for digital marketing, website development, SEO services, and Google Ads management in Loni Kalbhor, Hadapsar, Manjri, Uruli Kanchan, and Pune."
        canonicalPath="/contact"
      />
      <PageHero
        tag="Contact Us"
        title="Let's Build Something Great"
        highlightWord="Great"
        subtitle="Ready to transform your digital presence in Loni Kalbhor, Hadapsar, Manjri, Uruli Kanchan, and Pune? Get in touch today."
      />
      <ContactInfoSection />
      <ContactForm />
    </>
  );
};

export default ContactPage;
