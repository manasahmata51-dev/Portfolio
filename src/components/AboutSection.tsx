import { GraduationCap, Target, Briefcase } from "lucide-react";

const education = [
  { degree: "Diploma in CSE", school: "GM University, Davanagere", period: "2022–2024", score: "CGPA: 7.44" },
  { degree: "Polytechnic", school: "Bapuji Polytechnic, Davanagere", period: "", score: "CGPA: 7.88" },
  { degree: "High School", school: "Mahatma Gandhi English Medium High School", period: "", score: "78.88%" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="section-container relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <Target className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wider">About Me</span>
        </div>
        <h2 className="section-heading">Who I Am</h2>
        <p className="section-subheading max-w-2xl">
          A passionate fresher ready to turn data into decisions.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Objective */}
          <div className="glass-card space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold">Career Objective</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              An enthusiastic Data Analyst fresher seeking an entry-level opportunity to apply
              data analysis, visualization, and problem-solving skills while continuously
              learning and contributing to business insights.
            </p>
          </div>

          {/* Education */}
          <div className="glass-card space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-heading text-lg font-semibold">Education</h3>
            </div>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.degree} className="flex justify-between items-start border-b border-border pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-sm">{edu.degree}</p>
                    <p className="text-xs text-muted-foreground">{edu.school}</p>
                    {edu.period && <p className="text-xs text-muted-foreground">{edu.period}</p>}
                  </div>
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full whitespace-nowrap">
                    {edu.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft skills */}
        <div className="mt-8 flex flex-wrap gap-3">
          {["Problem-solving", "Quick Learner", "Communication", "Team Collaboration"].map((skill) => (
            <span key={skill} className="px-4 py-2 rounded-full border border-border bg-card text-sm font-medium text-foreground hover:border-primary/50 transition-colors">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
