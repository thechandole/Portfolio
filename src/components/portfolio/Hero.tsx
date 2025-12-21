import { useCallback } from "react";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profileImage from "@/assets/akash-profile.jpg";
import { Button } from "../ui/button";

const socialLinks = [
  {
    href: "mailto:thechandole@gmail.com",
    label: "Email",
    icon: Mail,
  },
  {
    href: "https://github.com/thechandole/akash-engineers",
    label: "GitHub",
    icon: Github,
    external: true,
  },
  {
    href: "https://linkedin.com/in/akash-chandole-57830223b",
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
];

export const Hero = () => {
  const scrollToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center section-padding bg-background text-foreground"
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* ================= PROFILE IMAGE ================= */}
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-accent/30 shadow-2xl float-animation bg-card">
                <img
                  src={profileImage}
                  alt="Akash Chandole – Full Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative blobs */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full blur-xl opacity-60 bg-linear-to-br from-cyan-400 to-blue-500"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full blur-lg opacity-40 bg-linear-to-br from-cyan-400 to-blue-500"
              />
            </div>
          </div>

          {/* ================= CONTENT ================= */}
          <div className="order-1 lg:order-2 text-center lg:text-left fade-in-up">
            <h1 className="font-heading text-5xl lg:text-6xl font-extrabold mb-6">
              Hi, I’m <span className="text-gradient">Akash</span>
            </h1>

            <h2 className="text-2xl lg:text-3xl text-muted-foreground mb-6">
              Full Stack Developer | React, Next.js & Cloud Enthusiast
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              I specialize in building scalable, performance-driven web
              applications with clean UI, accessibility, and real-world impact.
            </p>

            {/* ================= CTA ================= */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button
                onClick={() => scrollToSection("portfolio")}
                className="btn-hero text-lg px-8 py-4"
              >
                View Portfolio
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="text-lg px-8 py-4"
              >
                Contact Me
              </Button>
            </div>

            {/* ================= SOCIAL LINKS ================= */}
            <div className="flex gap-6 justify-center lg:justify-start">
              {socialLinks.map(({ href, label, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="
                    p-3 rounded-full
                    bg-card text-foreground
                    border border-border
                    hover:bg-cyan-400 hover:text-slate-50
                    transition-all duration-300
                    hover:scale-110
                  "
                >
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ================= SCROLL INDICATOR ================= */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce motion-reduce:animate-none">
          <button
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to about section"
            className="
              p-2 rounded-full
              bg-cyan-400/10 hover:bg-cyan-400/20
              transition-colors
            "
          >
            <ArrowDown className="text-cyan-400" size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};
