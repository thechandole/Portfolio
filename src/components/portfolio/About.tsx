import { GraduationCap, Heart, Target } from "lucide-react";

export const About = () => {
  return (
    <section
      id="about"
      className="
  section-padding
  bg-slate-200/30
  dark:bg-background
   duration-300
"
    >
      <div className="container mx-auto">
        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Curious about emerging technologies with a problem-solving mindset
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* ================= LEFT: EDUCATION & BIO ================= */}
          <div className="fade-in-up">
            <div className="card-portfolio mb-8">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-full bg-cyan-400/10">
                  <GraduationCap className="text-cyan-400" size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold mb-2">
                    Education
                  </h3>
                  <p className="text-muted-foreground mb-2">
                    <strong>Bachelor of Computer Applications (BCA)</strong> –
                    2022
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Master of Computer Applications (MCA)</strong> –
                    Currently Pursuing
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {/* Passion */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-orange-300/10 mt-1">
                  <Heart className="text-orange-300" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    Passion for Technology
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    I have an insatiable curiosity for emerging technologies and
                    love exploring new frameworks, tools, and methodologies that
                    improve the development process and create better user
                    experiences.
                  </p>
                </div>
              </div>

              {/* Problem Solving */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-cyan-400/10 mt-1">
                  <Target className="text-cyan-400" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">
                    Problem-Solving Mindset
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    I approach every challenge with analytical thinking and
                    creative solutions, building applications that function
                    flawlessly while delivering exceptional user experiences.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT: STATS ================= */}
          <div className="fade-in-up delay-200">
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "3+", label: "Years of Learning" },
                { value: "5+", label: "Projects Completed" },
                { value: "10+", label: "Technologies Mastered" },
                { value: "100%", label: "Commitment to Quality" },
              ].map((stat) => (
                <div key={stat.label} className="card-portfolio text-center">
                  <div className="text-3xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Focus Box */}
            <div className="mt-8 p-6 rounded-2xl border border-accent/20 bg-linear-to-r from-cyan-400/10 to-orange-300/10">
              <h4 className="font-semibold text-lg mb-3">Current Focus</h4>
              <p className="text-muted-foreground leading-relaxed">
                An MCA candidate with hands-on experience in building full-stack
                applications using modern frontend frameworks and robust backend
                systems, with a strong interest in cloud technologies,
                microservices, and user-centric design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
