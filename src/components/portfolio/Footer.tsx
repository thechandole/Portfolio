import { Github, Linkedin, Mail, Heart } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Mail size={20} />,
      href: "mailto:thechandole@gmail.com",
      label: "Email",
    },
    {
      icon: <Github size={20} />,
      href: "https://github.com/thechandole/akash-engineers",
      label: "GitHub",
    },
    {
      icon: <Linkedin size={20} />,
      href: "https://linkedin.com/in/akash-chandole-57830223b",
      label: "LinkedIn",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-800 text-slate-100 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          {/* LOGO / NAME */}
          <button
            onClick={scrollToTop}
            className="font-heading text-2xl font-bold mb-4 hover:text-cyan-400 transition-colors"
          >
            Akash Chandole
          </button>

          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Full Stack Developer passionate about creating scalable, user-friendly
            web applications that solve real-world problems and enhance user
            experiences.
          </p>

          {/* SOCIAL LINKS */}
          <div className="flex justify-center gap-6 mb-8">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={link.label}
                className="
                  p-3 rounded-full
                  bg-slate-800 text-slate-200
                  hover:bg-cyan-400 hover:text-slate-900
                  transition-all duration-300
                  hover:scale-110
                "
              >
                {link.icon}
              </a>
            ))}
          </div>

          {/* QUICK LINKS */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-sm">
            {["About", "Skills", "Services", "Portfolio", "Contact"].map(
              (section) => (
                <button
                  key={section}
                  onClick={() =>
                    document
                      .getElementById(section.toLowerCase())
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  {section}
                </button>
              )
            )}
          </div>

          {/* DIVIDER */}
          <div className="border-t border-slate-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
              <p>© {currentYear} Akash Tukaram Chandole. All rights reserved.</p>

              <p className="flex items-center gap-1">
                Built with{" "}
                <Heart
                  size={16}
                  className="text-red-400"
                  fill="currentColor"
                />{" "}
                using React & TypeScript
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
