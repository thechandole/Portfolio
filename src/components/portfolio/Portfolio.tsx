import { ExternalLink, Github } from "lucide-react";
import { Button } from "../ui/button";
import EcomImage from "@/assets/e-commerce.jpg";
import TodoImage from "@/assets/todo.jpg";
import PortfolioImage from "@/assets/portfolio.jpg";

export const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Web Application",
      description:
        "A comprehensive e-commerce platform built with React.js and Node.js, featuring user authentication, product management, shopping cart functionality, and secure payment integration.",
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Stripe API",
      ],
      features: [
        "User Authentication & Authorization",
        "Product Catalog Management",
        "Shopping Cart & Checkout",
        "Payment Gateway Integration",
        "Order Tracking System",
        "Admin Dashboard",
      ],
      image: EcomImage,
      liveUrl: "#",
      githubUrl: "https://github.com/thechandole/akash-engineers",
      status: "Live",
    },
    {
      title: "Task Management Platform",
      description:
        "A collaborative task management application with real-time notifications, built using React.js for the frontend and Node.js with MySQL for the backend infrastructure.",
      technologies: [
        "React.js",
        "Node.js",
        "MySQL",
        "Socket.io",
        "Material-UI",
      ],
      features: [
        "Task Creation & Assignment",
        "Real-time Notifications",
        "Project Organization",
        "Team Collaboration",
        "Progress Tracking",
        "Deadline Management",
      ],
      image: TodoImage,
      liveUrl: "#",
      githubUrl: "https://github.com/thechandole/akash-engineers",
      status: "In Development",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive portfolio website showcasing projects and skills, featuring dynamic content sections, contact form with email integration, and optimized performance.",
      technologies: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      features: [
        "Responsive Design",
        "Dynamic Project Showcase",
        "Contact Form Integration",
        "Smooth Animations",
        "SEO Optimization",
        "Performance Optimized",
      ],
      image: PortfolioImage,
      liveUrl: "#",
      githubUrl: "https://github.com/thechandole/akash-engineers",
      status: "Live",
    },
  ];

  return (
    <section id="portfolio" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            A showcase of my recent work in full-stack development,
            demonstrating practical solutions and technical expertise
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`grid lg:grid-cols-2 gap-12 items-center fade-in-up delay-${
                index * 200 + 100
              }`}
            >
              {/* Project Image */}
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative group">
                  <div className="overflow-hidden rounded-2xl shadow-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 bg-linear-to-t from-gray-800/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl flex items-end justify-center pb-8">
                    <div className="flex gap-4">
                      <Button
                        size="sm"
                        className="bg-white text-gray-800 hover:bg-white/90"
                        onClick={() => window.open(project.liveUrl, "_blank")}
                      >
                        <ExternalLink size={16} className="mr-2" />
                        Live Demo
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-white text-white hover:bg-white hover:text-gray-800"
                        onClick={() => window.open(project.githubUrl, "_blank")}
                      >
                        <Github size={16} className="mr-2" />
                        Code
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3 mb-4">
                  <h3 className="font-heading text-2xl lg:text-3xl font-bold">
                    {project.title}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === "Live"
                        ? "bg-green-100 text-green-800"
                        : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-500 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="
          px-3 py-1 rounded-full text-sm font-code
          bg-muted text-foreground
          dark:bg-slate-800 dark:text-slate-100
          border border-border
        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="font-semibold mb-3">Key Features:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm"
                      >
                        <div className="w-1.5 h-1.5 bg-linear-to-r from-cyan-400 to-orange-500 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button
                    className="btn-hero"
                    onClick={() => window.open(project.liveUrl, "_blank")}
                  >
                    <ExternalLink size={18} className="mr-2" />
                    View Project
                  </Button>
                  <Button
                    variant="outline"
                    className="btn-outline"
                    onClick={() => window.open(project.githubUrl, "_blank")}
                  >
                    <Github size={18} className="mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Projects CTA */}
        <div className="mt-20 text-center">
          <div className="card-portfolio max-w-2xl mx-auto">
            <h3 className="font-heading text-2xl font-semibold mb-4">
              Want to See More?
            </h3>
            <p className="text-muted-foreground mb-6">
              Check out my GitHub for additional projects, code samples, and contributions to open-source projects.
            </p>
            <Button 
              className="btn-hero"
              onClick={() => window.open('https://github.com/thechandole/akash-engineers', '_blank')}
            >
              <Github size={18} className="mr-2" />
              Visit GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
