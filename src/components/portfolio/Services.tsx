import { Code, Smartphone, Database, Globe, Zap, Shield } from "lucide-react";

export const Services = () => {
  const services = [
    {
      title: "Full Stack Web Development",
      description:
        "Complete web application development from frontend design to backend implementation, database integration, and API deployment.",
      features: [
        "Custom React.js Applications",
        "Node.js Backend Development",
        "Database Design & Integration",
        "RESTful API Development",
      ],
      icon: <Code className="text-cyan-400" size={32} />,
      color: "from-cyan-400/20 to-cyan-400/5",
    },
    {
      title: "Responsive Design",
      description:
        "Mobile-first, responsive web applications that provide seamless experiences across all devices and screen sizes.",
      features: [
        "Mobile-First Approach",
        "Cross-Browser Compatibility",
        "Optimized Performance",
        "Accessibility Standards",
      ],
      icon: <Smartphone className="text-orange-400" size={32} />,
      color: "from-orange-400/20 to-orange-400/5",
    },
    {
      title: "Database Solutions",
      description:
        "Robust database design and management solutions for efficient data storage, retrieval, and scalability.",
      features: [
        "MongoDB Integration",
        "MySQL Development",
        "Data Modeling",
        "Performance Optimization",
      ],
      icon: <Database className="text-cyan-400" size={32} />,
      color: "from-cyan-400/20 to-cyan-400/5",
    },
    {
      title: "API Development",
      description:
        "Scalable and secure API solutions that enable seamless communication between different systems and applications.",
      features: [
        "RESTful Web Services",
        "Authentication & Security",
        "API Documentation",
        "Third-party Integrations",
      ],
      icon: <Globe className="text-orange-400" size={32} />,
      color: "from-orange-400/20 to-orange-400/5",
    },
    {
      title: "Performance Optimization",
      description:
        "Speed and efficiency optimization to ensure your applications load quickly and perform smoothly under any load.",
      features: [
        "Code Optimization",
        "Bundle Size Reduction",
        "Caching Strategies",
        "Load Time Improvement",
      ],
      icon: <Zap className="text-cyan-400" size={32} />,
      color: "from-cyan-400/20 to-cyan-400/5",
    },
    {
      title: "Secure Development",
      description:
        "Implementation of security best practices to protect your applications and user data from potential threats.",
      features: [
        "Secure Authentication",
        "Data Encryption",
        "Input Validation",
        "Security Auditing",
      ],
      icon: <Shield className="text-orange-400" size={32} />,
      color: "from-orange-400/20 to-orange-400/5",
    },
  ];

  return (
    <section
      id="services"
      className="section-padding bg-slate-200/30 dark:bg-background"
    >
      <div className="container mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            My <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive full-stack development solutions focused on creating
            responsive, scalable, and user-friendly applications
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`card-portfolio group hover:scale-105 transition fade-in-up delay-${
                index * 100 + 100
              }`}
            >
              <div
                className={`p-4 rounded-2xl bg-linear-to-br ${service.color} mb-6 w-fit`}
              >
                {service.icon}
              </div>

              <h3 className="font-heading text-xl font-semibold mb-4 group-hover:text-cyan-400 transition-colors">
                {service.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 bg-linear-to-r from-cyan-400 to-orange-400 rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="card-portfolio bg-linear-to-r from-gray-800 to-gray-600/80 text-slate-50">
            <h3 className="font-heading text-2xl font-semibold mb-4">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-slate-50/90 mb-6 max-w-2xl mx-auto">
              Let's collaborate to bring your ideas to life with modern, scalable, and user-focused solutions.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
