import { Database, Code, FileSpreadsheet, Sheet, GitBranch, Cpu } from "lucide-react";

const skills = [
  { name: "SQL", level: 60, icon: Database, color: "from-primary to-primary/60" },
  { name: "Python (Pandas, NumPy)", level: 65, icon: Code, color: "from-accent to-accent/60" },
  { name: "MS Excel", level: 80, icon: FileSpreadsheet, color: "from-primary to-accent" },
  { name: "Google Sheets", level: 75, icon: Sheet, color: "from-accent to-primary" },
  { name: "Git", level: 55, icon: GitBranch, color: "from-primary/80 to-primary" },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-card/50">
      <div className="section-container">
        <div className="flex items-center gap-3 mb-2">
          <Cpu className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Skills</span>
        </div>
        <h2 className="section-heading">Technical Arsenal</h2>
        <p className="section-subheading">Tools & technologies I work with.</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div key={skill.name} className="glass-card group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold">{skill.name}</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Proficiency</span>
                    <span className="font-medium">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
