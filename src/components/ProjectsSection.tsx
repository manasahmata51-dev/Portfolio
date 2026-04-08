import { ExternalLink, Github, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import burgerImg from "@/assets/project-burger-billing.jpg";
import preprocessImg from "@/assets/project-data-preprocessing.jpg";
import edaImg from "@/assets/project-eda.jpg";
import faceMaskImg from "@/assets/project-face-mask.jpg";

const projects = [
  {
    title: "Burger Billing System",
    tech: "Python",
    description: "A system to manage billing operations using Python with user-friendly interface.",
    github: "https://github.com/manasahmata51-dev/Burger-billing-system-using-python",
    color: "border-l-primary",
    image: burgerImg,
  },
  {
    title: "Data Preprocessing",
    tech: "Python",
    description: "Cleaned and prepared raw data for analysis using Pandas and NumPy.",
    github: "https://github.com/manasahmata51-dev/Data-preprocessing-using-python-",
    color: "border-l-accent",
    image: preprocessImg,
  },
  {
    title: "Exploratory Data Analysis",
    tech: "Python",
    description: "Performed EDA using Python libraries to uncover patterns and insights.",
    github: "https://github.com/manasahmata51-dev/Exploratory-Data-analysis",
    color: "border-l-primary",
    image: edaImg,
  },
  {
    title: "Face Mask Detection",
    tech: "Python, HTML",
    description: "Developed a real-time detection system using Python and web technologies.",
    github: "https://github.com/manasahmata51-dev/face_mask_detection_updated",
    color: "border-l-accent",
    image: faceMaskImg,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="section-container">
        <div className="flex items-center gap-3 mb-2">
          <FolderOpen className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Projects</span>
        </div>
        <h2 className="section-heading">Featured Work</h2>
        <p className="section-subheading">Real-world projects showcasing my analytical skills.</p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`glass-card border-l-4 ${project.color} group overflow-hidden p-0`}
            >
              {/* Project image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5 pt-3">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-heading text-lg font-semibold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {project.tech}
                    </span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <Button asChild variant="outline" size="sm" className="rounded-full gap-2">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-3.5 w-3.5" /> View on GitHub
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;