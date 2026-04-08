import { ArrowDown, Github, Linkedin, Mail, Download, BarChart3, Code, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import profilePhoto from "@/assets/profile-photo.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div className="absolute top-10 right-0 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[100px]" />

      {/* Animated grid lines */}
      <div className="absolute inset-0 overflow-hidden opacity-[0.03]">
        <div className="absolute top-0 left-1/4 w-px h-full bg-foreground" />
        <div className="absolute top-0 left-2/4 w-px h-full bg-foreground" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-foreground" />
        <div className="absolute top-1/3 left-0 w-full h-px bg-foreground" />
        <div className="absolute top-2/3 left-0 w-full h-px bg-foreground" />
      </div>

      <div className="section-container relative z-10 py-24 pt-28">
        {/* Mobile: photo on top */}
        <div className="flex flex-col lg:hidden items-center mb-10 animate-fade-up">
          <ProfileImage />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                <BarChart3 className="h-3.5 w-3.5" />
                Data Analyst
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] animate-fade-up-delay-1">
              Hi, I'm{" "}
              <span className="gradient-text">Manasa</span>
              <br />
              <span className="text-muted-foreground text-2xl sm:text-3xl lg:text-4xl font-medium">
                H Mata
              </span>
            </h1>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start animate-fade-up-delay-3">
              <Button asChild size="lg" className="rounded-full gap-2">
                <a href="#projects">
                  View Projects <ArrowDown className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full gap-2">
                <a href="#contact">
                  <Mail className="h-4 w-4" /> Contact Me
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full gap-2">
                <a href="#" download>
                  <Download className="h-4 w-4" /> Resume
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-2 justify-center lg:justify-start animate-fade-up-delay-3">
              <a
                href="https://linkedin.com/in/manasa-h-mata"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/manasahmata51-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="mailto:manasahmata51@gmail.com"
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: Profile image (desktop only) */}
          <div className="hidden lg:flex flex-col items-center gap-8 animate-fade-up-delay-2">
            <ProfileImage />
            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
              {[
                { value: "4+", label: "Projects", icon: Code },
                { value: "5+", label: "Skills", icon: Database },
                { value: "7.44", label: "CGPA", icon: BarChart3 },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="glass-card text-center py-3 px-2">
                    <Icon className="h-3.5 w-3.5 text-primary mx-auto mb-1" />
                    <p className="text-xl font-bold gradient-text">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile stats */}
        <div className="grid grid-cols-3 gap-3 mt-10 lg:hidden animate-fade-up-delay-3">
          {[
            { value: "4+", label: "Projects", icon: Code },
            { value: "5+", label: "Skills", icon: Database },
            { value: "7.44", label: "CGPA", icon: BarChart3 },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="glass-card text-center py-3 px-2">
                <Icon className="h-3.5 w-3.5 text-primary mx-auto mb-1" />
                <p className="text-xl font-bold gradient-text">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ProfileImage = () => (
  <div className="relative group">
    {/* Gradient background glow */}
    <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 rounded-full blur-2xl opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

    {/* Rotating ring */}
    <div className="absolute -inset-2 rounded-full border border-dashed border-primary/20 animate-[spin_20s_linear_infinite]" />

    {/* Main image container */}
    <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2 border-border shadow-2xl shadow-primary/10 group-hover:scale-[1.03] transition-transform duration-500 ease-out">
      <img
        src={profilePhoto}
        alt="Manasa H Mata — Data Analyst"
        width={512}
        height={512}
        className="w-full h-full object-cover"
      />
    </div>

    {/* Floating tech badges */}
    <div className="absolute -top-2 -right-2 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg animate-float border border-primary/50">
      Python
    </div>
    <div
      className="absolute -bottom-2 -left-2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-bold shadow-lg animate-float border border-accent/50"
      style={{ animationDelay: "1s" }}
    >
      SQL
    </div>
    <div
      className="absolute top-1/2 -right-6 px-2.5 py-1 rounded-full bg-card text-foreground text-xs font-bold shadow-lg animate-float border border-border"
      style={{ animationDelay: "1.5s" }}
    >
      📊
    </div>
  </div>
);

export default HeroSection;
