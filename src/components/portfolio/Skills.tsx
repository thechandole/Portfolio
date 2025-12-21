import { Code, Database, Server, Globe, GitBranch, Cloud } from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Front-End Development",
      icon: <Globe className="text-cyan-400" size={24} />,
      skills: [
        { name: "HTML5 & CSS3", level: 95 },
        { name: "JavaScript (ES6+)", level: 90 },
        { name: "React.js", level: 88 },
        { name: "Responsive Design", level: 92 },
      ],
    },
    {
      title: "Back-End Development",
      icon: <Server className="text-orange-400" size={24} />,
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 88 },
        { name: "RESTful APIs", level: 90 },
        { name: "Authentication", level: 82 },
      ],
    },
    {
      title: "Database & Storage",
      icon: <Database className="text-cyan-400" size={24} />,
      skills: [
        { name: "MongoDB", level: 87 },
        { name: "MySQL", level: 83 },
        { name: "Database Design", level: 85 },
        { name: "Query Optimization", level: 80 },
      ],
    },
    {
      title: "Tools & Technologies",
      icon: <Code className="text-orange-400" size={24} />,
      skills: [
        { name: "Git & GitHub", level: 88 },
        { name: "Cloud Deployment", level: 80 },
        { name: "API Testing", level: 85 },
        { name: "Code Review", level: 82 },
      ],
    },
  ];

  const additionalSkills = [
    { name: "Scalable Architecture", icon: <Cloud className="text-cyan-400" size={20} /> },
    { name: "Version Control", icon: <GitBranch className="text-orange-400" size={20} /> },
    { name: "Maintainable Code", icon: <Code className="text-cyan-400" size={20} /> },
    { name: "Performance Optimization", icon: <Server className="text-orange-400" size={20} /> },
  ];

  return (
    <section id="skills" className="section-padding bg-background">
      <div className="container mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive expertise across the full development stack
          </p>
        </div>

        {/* SKILL CATEGORIES */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`card-portfolio fade-in-up delay-${index * 100 + 100}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-muted">
                  {category.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground font-code">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Skill Bar */}
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-linear-to-r from-cyan-400 to-orange-400 rounded-full transition-all"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ADDITIONAL SKILLS */}
        <div className="text-center">
          <h3 className="font-heading text-2xl font-semibold mb-8">
            Additional Expertise
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {additionalSkills.map((skill, index) => (
              <div
                key={skill.name}
                className={`card-portfolio text-center py-6 fade-in-up delay-${index * 100 + 300}`}
              >
                <div className="flex justify-center mb-3">
                  <div className="p-3 rounded-full bg-muted">
                    {skill.icon}
                  </div>
                </div>
                <p className="font-medium text-sm">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SUMMARY */}
        <div className="mt-16 card-portfolio bg-linear-to-r from-cyan-400/10 to-orange-300/10 border border-accent/20">
          <div className="text-center">
            <h3 className="font-heading text-2xl font-semibold mb-4">
              <span className="text-gradient">Full Stack Proficiency</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-4xl mx-auto">
              With expertise spanning from frontend user interfaces to backend APIs
              and database management, I deliver complete, production-ready web
              applications. My focus on clean, maintainable code and modern best
              practices ensures scalable solutions that grow with business needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
