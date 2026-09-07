import FarmexLogo from "@/components/ui/FarmexLogo";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 9.5H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H7v3h3v7h3v-7h2.6l.4-3H13V9.5c0-.55.45-1 1-1z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.03 5 12 5 12 5s-6.03 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.97 19 12 19 12 19s6.03 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Farmex on Facebook",
    name: "Facebook",
    href: "https://www.facebook.com/farmexbd",
    icon: FacebookIcon,
  },
  {
    label: "Farmex on YouTube",
    name: "YouTube",
    href: "https://www.youtube.com/@farmexshop8654",
    icon: YoutubeIcon,
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-sidebar px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <FarmexLogo variant="footer" asLink />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Navigating the future of urban farming - hyper-local rooftop
              farms, precision systems, and farm-to-door delivery across
              Bangladesh.
            </p>
          </div>

          <div className="lg:text-right">
            <p className="eyebrow">Connect</p>
            <div className="mt-4 flex flex-wrap gap-3 lg:justify-end">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/15">
                      <Icon className="h-4 w-4" />
                    </span>
                    {social.name}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Farmex Shop Ltd.</p>
          <p className="font-display text-muted-foreground">
            Everyone can be a little green.
          </p>
        </div>
      </div>
    </footer>
  );
}
