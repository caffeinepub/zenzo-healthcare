import { Heart } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Events", href: "#events" },
  { label: "Partners", href: "#partners" },
  { label: "Speakers", href: "#speakers" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-foreground text-primary-foreground py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          <div>
            <img
              src="/assets/uploads/ZENO_LOGO_transparent-1.png"
              alt="Zenzo Healthcare"
              className="h-10 w-auto mb-3 brightness-0 invert"
            />
            <p className="text-primary-foreground/60 text-sm max-w-xs">
              Transforming corporate wellness through expert health sessions,
              speaker events, and meaningful partnerships across India.
            </p>
          </div>
          <nav className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`footer.${link.label.toLowerCase()}.link`}
                className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
          <p>© {year} Zenzo Healthcare. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={13} className="text-accent fill-current" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
              data-ocid="footer.caffeine.link"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
